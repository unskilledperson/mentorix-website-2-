import { siteConfig } from "@/data/site";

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

async function dispatchToResend(
  subject: string,
  textBody: string,
  replyTo: string
): Promise<boolean> {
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

function escapeSheetFormulaPrefix(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  // Prevent Google Sheets / Excel from parsing +971... or leading 0/+/-/= as formulas (#ERROR!)
  if (/^[=+\-@]/.test(trimmed) || /^0\d+$/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return value;
}

async function dispatchToWebhook(
  payload: Record<string, unknown>
): Promise<boolean> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) return false;

  const sheetSafePayload = Object.fromEntries(
    Object.entries(payload).map(([k, v]) => [k, escapeSheetFormulaPrefix(v)])
  );

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sheetSafePayload),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`CRM webhook failed (${res.status})`);
  }
  return true;
}

export async function persistSubmission(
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
