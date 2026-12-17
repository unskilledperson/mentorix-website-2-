import type { Metadata } from "next";
import Image from "next/image";
import { Briefcase, MapPin, CheckCircle2, ArrowDown } from "lucide-react";
import { careerOpenings } from "@/data/careers";
import { siteConfig } from "@/data/site";
import { CareerApplicationForm } from "@/components/CareerApplicationForm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Mentorix Institute in Al Karama, Dubai. Explore openings for AI & Corporate Trainers, NRI Admissions Counsellors, IELTS Instructors, and Student Relations staff.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers | Mentorix Institute",
    description:
      "Join Mentorix Institute in Al Karama, Dubai across corporate training, admissions advising, and language instruction.",
    url: "/careers",
    images: ["/images/heroes/hero-careers.jpg"],
  },
};

export default function CareersPage() {
  return (
    <>
      <section className="border-b border-[var(--t-border)] bg-[var(--t-hero-bg)] py-14 text-[var(--t-hero-fg)] sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                Careers at Mentorix Dubai
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Teach, Advise &amp; Build Impactful Careers in the UAE
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--t-hero-muted)] sm:text-lg">
                We look for practitioners, trainers, and advisors who uphold our three
                principles:{" "}
                <strong className="text-[var(--t-hero-fg)]">
                  Honest advice, High standards, and Responsibility for results
                </strong>
                .
              </p>
              <a
                href="#apply-form"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] hover:bg-[var(--t-accent-hover)]"
              >
                Apply Now
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-2.5 shadow-lg">
                <Image
                  src="/images/heroes/hero-careers.jpg"
                  alt="Mentorix Dubai faculty and academic advisors collaborating"
                  width={1280}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="aspect-video w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--t-card)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-[var(--t-ink)]">
              Current Openings
            </h2>
            <p className="mt-1 text-sm text-[var(--t-muted)]">
              Based at {siteConfig.address} (with hybrid/client-site options for faculty)
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {careerOpenings.map((job) => (
              <article
                key={job.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--t-surface)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]">
                      {job.department}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--t-accent-text)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {job.type}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--t-ink)]">
                    {job.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--t-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
                    {job.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--t-muted)]">
                    {job.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[var(--t-border)] pt-4 text-sm text-[var(--t-ink)]">
                    {job.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent-text)]"
                          aria-hidden="true"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#apply-form"
                  className="mt-6 inline-flex min-h-[44px] w-fit items-center rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-4 py-2 text-sm font-semibold text-[var(--t-ink)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent-text)]"
                >
                  Apply for This Role →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--t-border)] bg-[var(--t-page-bg)] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <CareerApplicationForm />
        </div>
      </section>
    </>
  );
}
