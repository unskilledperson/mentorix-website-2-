"use server";

import { randomInt } from "node:crypto";
import { serviceDivisions } from "@/data/services";

export interface FormSubmissionState {
  success: boolean;
  message: string;
  referenceId?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,24}$/;

function clampText(value: FormDataEntryValue | null, maxLen: number): string {
  return String(value ?? "")
    .trim()
    .slice(0, maxLen);
}

export async function submitConsultationAction(
  _prevState: FormSubmissionState,
  formData: FormData
): Promise<FormSubmissionState> {
  const fullName = clampText(formData.get("fullName"), 120);
  const phone = clampText(formData.get("phone"), 30);
  const email = clampText(formData.get("email"), 160);
  const rawDivision = clampText(formData.get("division"), 120);
  const mode = clampText(formData.get("mode"), 100);
  const _notes = clampText(formData.get("notes"), 1500);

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

  const validDivision =
    serviceDivisions.find((d) => d.title === rawDivision)?.title ??
    "Mentorix Programmes";

  const ref = `MX-${randomInt(100000, 999999)}`;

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
  const fullName = clampText(formData.get("fullName"), 120);
  const email = clampText(formData.get("email"), 160);
  const role = clampText(formData.get("role"), 140);
  const _notes = clampText(formData.get("notes"), 1500);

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

  const ref = `MXC-${randomInt(10000, 99999)}`;

  return {
    success: true,
    referenceId: ref,
    message: `Application received (${ref}) for ${role}. Our hiring team at Mentorix Institute Dubai will review your profile and get in touch.`,
  };
}
