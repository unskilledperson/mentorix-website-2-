"use client";

import { useActionState, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { submitConsultationAction, type FormSubmissionState } from "@/app/actions";
import { serviceDivisions } from "@/data/services";
import { siteConfig } from "@/data/site";

const initialState: FormSubmissionState = {
  success: false,
  message: "",
};

interface ConsultationFormProps {
  defaultDivision?: string;
  defaultProgramme?: string;
}

export function ConsultationForm({
  defaultDivision = serviceDivisions[0].title,
  defaultProgramme = "",
}: ConsultationFormProps) {
  const searchParams = useSearchParams();
  const [selectedDivision, setSelectedDivision] = useState(defaultDivision);
  const [programmeNote, setProgrammeNote] = useState(defaultProgramme);

  useEffect(() => {
    const paramDiv = searchParams.get("division");
    if (paramDiv) {
      const matched = serviceDivisions.find((d) => d.title === paramDiv);
      if (matched) setSelectedDivision(matched.title);
    }
    const paramProg = searchParams.get("programme");
    if (paramProg) {
      setProgrammeNote(paramProg.slice(0, 140));
    }
  }, [searchParams]);

  const [state, formAction, isPending] = useActionState(
    submitConsultationAction,
    initialState
  );

  return (
    <div
      id="enquiry-form"
      className="rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6">
        <span className="inline-flex rounded-full bg-[var(--t-surface)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]">
          Free 1-on-1 Consultation
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-[var(--t-ink)]">
          Speak With a Mentorix Advisor
        </h2>
        <p className="mt-1.5 text-sm text-[var(--t-muted)]">
          Share your goal — whether upskilling in AI or logistics for your UAE career,
          NRI admissions to India, online degrees, study abroad, tuition, or attestation.
        </p>
      </div>

      {state.success ? (
        <div
          role="status"
          className="rounded-2xl border border-[var(--t-accent)] bg-[var(--t-surface-soft)] p-6 text-[var(--t-ink)]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[var(--t-accent-text)]"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-lg font-bold">Enquiry Confirmed</h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--t-muted)]">
                {state.message}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-2 text-sm font-semibold text-[var(--t-accent-fg)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Continue on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form action={formAction} className="space-y-4">
          <input
            type="text"
            name="companyWebsite"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {state.message && !state.success && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
            >
              {state.message}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
              >
                Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                placeholder="Your full name"
                className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
              >
                Phone / WhatsApp (UAE or Intl) *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+971 50 000 0000"
                className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
              >
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@company.ae"
                className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mode"
                className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
              >
                Preferred Format
              </label>
              <select
                id="mode"
                name="mode"
                defaultValue="Evening / Weekend (Working Professional)"
                className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
              >
                <option>Evening / Weekend (Working Professional)</option>
                <option>Corporate Team Training (Dubai On-Site)</option>
                <option>In-Centre Al Karama Consultation</option>
                <option>Live Online Consultation</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="division"
              className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
            >
              Service Division
            </label>
            <select
              id="division"
              name="division"
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
            >
              {serviceDivisions.map((div) => (
                <option key={div.slug} value={div.title}>
                  {div.number} — {div.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="notes"
              className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
            >
              Course, University Target, or Question
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={programmeNote}
              onChange={(e) => setProgrammeNote(e.target.value)}
              placeholder="Tell us your preferred course, corporate team size, NRI admission target, or document service..."
              className="w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--t-accent)] px-6 py-3 text-sm font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)] disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {isPending ? "Submitting..." : "Request Free Consultation"}
            </button>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-5 py-3 text-sm font-semibold text-[var(--t-ink)] transition-colors hover:border-[var(--t-accent)]"
            >
              <MessageCircle className="h-4 w-4 text-[var(--t-accent-text)]" aria-hidden="true" />
              Instant WhatsApp Chat
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
