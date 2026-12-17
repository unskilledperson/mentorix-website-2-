"use client";

import { useActionState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { submitCareerAction, type FormSubmissionState } from "@/app/actions";
import { careerOpenings } from "@/data/careers";

const initialState: FormSubmissionState = {
  success: false,
  message: "",
};

export function CareerApplicationForm() {
  const [state, formAction, isPending] = useActionState(
    submitCareerAction,
    initialState
  );

  return (
    <div
      id="apply-form"
      className="rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-[var(--t-ink)]">
        Apply to Join Mentorix Institute
      </h2>
      <p className="mt-1.5 text-sm text-[var(--t-muted)]">
        Send your details and role interest. You may also email your CV directly to{" "}
        <a
          href="mailto:info@mentorixinstitute.com?subject=Career%20Application"
          className="font-semibold text-[var(--t-accent-text)] hover:underline"
        >
          info@mentorixinstitute.com
        </a>
        .
      </p>

      {state.success ? (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-[var(--t-accent)] bg-[var(--t-surface-soft)] p-5 text-[var(--t-ink)]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--t-accent-text)]"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed">{state.message}</p>
          </div>
        </div>
      ) : (
        <form action={formAction} className="mt-6 space-y-4">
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
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {state.message}
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="career-name"
                className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
              >
                Full Name *
              </label>
              <input
                id="career-name"
                name="fullName"
                type="text"
                required
                placeholder="Your full name"
                className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="career-email"
                className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
              >
                Email Address *
              </label>
              <input
                id="career-email"
                name="email"
                type="email"
                required
                placeholder="you@email.com"
                className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="career-role"
              className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
            >
              Role Applying For *
            </label>
            <select
              id="career-role"
              name="role"
              className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
            >
              {careerOpenings.map((job) => (
                <option key={job.id} value={job.title}>
                  {job.title}
                </option>
              ))}
              <option value="General Talent / Visiting Trainer">
                General Talent / Visiting Faculty
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="career-notes"
              className="mb-1.5 block text-sm font-semibold text-[var(--t-ink)]"
            >
              LinkedIn / Portfolio &amp; Experience Summary
            </label>
            <textarea
              id="career-notes"
              name="notes"
              rows={3}
              placeholder="Share your LinkedIn URL, teaching/industry background, and availability in Dubai..."
              className="w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-3.5 text-sm text-[var(--t-ink)] focus:border-[var(--t-accent)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[var(--t-accent)] px-6 py-3 text-sm font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)] disabled:opacity-60"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {isPending ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      )}
    </div>
  );
}
