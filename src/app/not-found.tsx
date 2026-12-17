import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[var(--t-page-bg)] py-24">
      <div className="mx-auto max-w-xl px-4 text-center">
        <span className="inline-flex rounded-full bg-[var(--t-card)] px-3.5 py-1 font-mono text-xs font-semibold text-[var(--t-accent-text)] ring-1 ring-[var(--t-border)]">
          404 · Page Not Found
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-[var(--t-ink)] sm:text-4xl">
          We Could Not Find That Page
        </h1>
        <p className="mt-3 text-base text-[var(--t-muted)]">
          The page you requested may have moved. Return to Mentorix Institute Home or
          browse our five specialist divisions.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] hover:bg-[var(--t-accent-hover)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--t-border)] bg-[var(--t-card)] px-5 py-2.5 text-sm font-semibold text-[var(--t-ink)] hover:border-[var(--t-accent)]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
