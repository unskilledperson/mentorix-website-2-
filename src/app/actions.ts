"use server";

import { randomInt } from "node:crypto";
import { headers } from "next/headers";
import { serviceDivisions } from "@/data/services";
import { siteConfig } from "@/data/site";

export interface FormSubmissionState {
  success: boolean;
  message: string;
  referenceId?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,24}$/;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const submissionBuckets = new Map<string, number[]>();

function clampText(value: FormDataEntryValue | null, maxLen: number): string {
  return String(value ?? "")
    .trim()
    .slice(0, maxLen);
}

async function isRateLimited(email: string): Promise<boolean> {
  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `${forwarded}:${email.toLowerCase()}`;
  const now = Date.now();
  const recent = (submissionBuckets.get(key) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    submissionBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  submissionBuckets.set(key, recent);
  if (submissionBuckets.size > 500) {
    const firstKey = submissionBuckets.keys().next().value;
    if (firstKey) submissionBuckets.delete(firstKey);
  }
  return false;
}

async function dispatchToSupabase(
  table: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;

  const res = await fetch(`${url}/rest/v1/${encodeURIComponent(table)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`Supabase insert failed (${res.status})`);
  }
  return true;
}

async function dispatchToResend(subject: string, textBody: string, replyTo: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const toEmail = process.env.CONTACT_RECIPIENT_EMAIL || siteConfig.email;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Mentorix Institute <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: replyTo,
      subject,
      text: textBody,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`Resend API failed (${res.status})`);
  }
  return true;
}

async function dispatchToWebhook(payload: Record<string, unknown>): Promise<boolean> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) return false;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`CRM webhook failed (${res.status})`);
  }
  return true;
}

async function persistSubmission(
  supabaseTable: string,
  emailSubject: string,
  emailBody: string,
  replyTo: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  const hasSupabase = Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasWebhook = Boolean(process.env.CRM_WEBHOOK_URL);

  if (!hasSupabase && !hasResend && !hasWebhook) {
    console.info("[mentorix-lead-preview]", JSON.stringify(payload));
    return true;
  }

  const jobs: Promise<boolean>[] = [];
  if (hasSupabase) jobs.push(dispatchToSupabase(supabaseTable, payload));
  if (hasResend) jobs.push(dispatchToResend(emailSubject, emailBody, replyTo));
  if (hasWebhook) jobs.push(dispatchToWebhook(payload));

  const results = await Promise.allSettled(jobs);
  const succeeded = results.some(
    (r) => r.status === "fulfilled" && r.value === true
  );
  if (!succeeded) {
    for (const r of results) {
      if (r.status === "rejected") {
        console.error("[mentorix-lead-error]", r.reason);
      }
    }
    return false;
  }
  return true;
}

export async function submitConsultationAction(
  _prevState: FormSubmissionState,
  formData: FormData
): Promise<FormSubmissionState> {
  // Honeypot spam trap
  if (clampText(formData.get("companyWebsite"), 120)) {
    return {
      success: true,
      referenceId: "MX-SPAMFILTER",
      message: "Thank you. Your enquiry has been received.",
    };
  }

  const fullName = clampText(formData.get("fullName"), 120);
  const phone = clampText(formData.get("phone"), 30);
  const email = clampText(formData.get("email"), 160);
  const rawDivision = clampText(formData.get("division"), 120);
  const mode = clampText(formData.get("mode"), 100);
  const notes = clampText(formData.get("notes"), 1500);

  if (!fullName || !phone || !email) {
    return {
      success: false,
      message: "Please enter your name, phone/WhatsApp number, and email address.",
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }

  if (!PHONE_REGEX.test(phone)) {
    return {
      success: false,
      message: "Please enter a valid phone or WhatsApp number.",
    };
  }

  if (await isRateLimited(email)) {
    return {
      success: false,
      message:
        "Too many requests in a short time. Please wait a minute or reach us on WhatsApp.",
    };
  }

  const validDivision =
    serviceDivisions.find((d) => d.title === rawDivision)?.title ??
    "Mentorix Programmes";

  const ref = `MX-${randomInt(100000, 999999)}`;
  const table = process.env.SUPABASE_ENQUIRIES_TABLE || "consultation_enquiries";
  const payload = {
    type: "consultation",
    reference_id: ref,
    full_name: fullName,
    phone,
    email,
    division: validDivision,
    format: mode || "Flexible",
    notes,
    submitted_at: new Date().toISOString(),
  };

  const ok = await persistSubmission(
    table,
    `New Consultation Enquiry (${ref}) — ${validDivision}`,
    `Reference: ${ref}\nName: ${fullName}\nPhone: ${phone}\nEmail: ${email}\nDivision: ${validDivision}\nFormat: ${
      mode || "Flexible"
    }\nNotes:\n${notes || "—"}`,
    email,
    payload
  );

  if (!ok) {
    return {
      success: false,
      message: `We could not reach our submission service right now. Please WhatsApp ${siteConfig.phone} or email ${siteConfig.email}.`,
    };
  }

  return {
    success: true,
    referenceId: ref,
    message: `Thank you, ${fullName}. Your enquiry (${ref}) for ${validDivision} (${mode || "Flexible"}) has been logged. An advisor from our Al Karama, Dubai office will reach out within one business day.`,
  };
}

export async function submitCareerAction(
  _prevState: FormSubmissionState,
  formData: FormData
): Promise<FormSubmissionState> {
  if (clampText(formData.get("companyWebsite"), 120)) {
    return {
      success: true,
      referenceId: "MXC-SPAMFILTER",
      message: "Thank you. Your application has been received.",
    };
  }

  const fullName = clampText(formData.get("fullName"), 120);
  const email = clampText(formData.get("email"), 160);
  const role = clampText(formData.get("role"), 140);
  const notes = clampText(formData.get("notes"), 1500);

  if (!fullName || !email || !role) {
    return {
      success: false,
      message: "Please fill in your name, email address, and the role you are applying for.",
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
    };
  }

  if (await isRateLimited(email)) {
    return {
      success: false,
      message:
        "Too many submissions in a short time. Please wait a minute before trying again.",
    };
  }

  const ref = `MXC-${randomInt(10000, 99999)}`;
  const table = process.env.SUPABASE_CAREERS_TABLE || "career_applications";
  const payload = {
    type: "career_application",
    reference_id: ref,
    full_name: fullName,
    email,
    role,
    notes,
    submitted_at: new Date().toISOString(),
  };

  const ok = await persistSubmission(
    table,
    `New Career Application (${ref}) — ${role}`,
    `Reference: ${ref}\nName: ${fullName}\nEmail: ${email}\nRole: ${role}\nExperience / Portfolio:\n${
      notes || "—"
    }`,
    email,
    payload
  );

  if (!ok) {
    return {
      success: false,
      message: `We could not process your application right now. Please email your CV directly to ${siteConfig.email}.`,
    };
  }

  return {
    success: true,
    referenceId: ref,
    message: `Application received (${ref}) for ${role}. Our hiring team at Mentorix Institute Dubai will review your profile and get in touch.`,
  };
}
