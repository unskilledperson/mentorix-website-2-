import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Users } from "lucide-react";
import { getDivisionBySlug, serviceDivisions } from "@/data/services";
import { ConsultationForm } from "@/components/ConsultationForm";

export function generateStaticParams() {
  return serviceDivisions.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);
  if (!division) return { title: "Service Not Found" };

  return {
    title: `${division.title} — Division ${division.number}`,
    description: division.description,
    alternates: { canonical: `/services/${division.slug}` },
    openGraph: {
      title: `${division.title} | Mentorix Institute`,
      description: division.description,
      url: `/services/${division.slug}`,
      images: [division.image],
    },
  };
}

export default async function ServiceDivisionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);
  if (!division) notFound();

  const currentIdx = serviceDivisions.findIndex((d) => d.slug === division.slug);
  const prevDivision = currentIdx > 0 ? serviceDivisions[currentIdx - 1] : null;
  const nextDivision =
    currentIdx < serviceDivisions.length - 1
      ? serviceDivisions[currentIdx + 1]
      : null;

  return (
    <>
      {/* Division Hero with Unique Division Image */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-hero-bg)] py-14 text-[var(--t-hero-fg)] sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--t-accent-text)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All {serviceDivisions.length} Divisions
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[var(--t-dark-band)] px-3 py-1 font-mono text-xs font-bold text-white">
                  Division {division.number}
                </span>
                <span className="rounded-full bg-[var(--t-accent)] px-3 py-1 text-xs font-semibold text-[var(--t-accent-fg)]">
                  {division.badge}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                {division.title}
              </h1>
              <p className="mt-3 text-lg font-semibold text-[var(--t-accent-text)]">
                {division.headline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--t-hero-muted)]">
                {division.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {division.deliveryModes.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-lg border border-[var(--t-border)] bg-[var(--t-card)] px-3.5 py-2 text-xs font-semibold text-[var(--t-ink)]"
                  >
                    {mode}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-2.5 shadow-lg">
                <Image
                  src={division.image}
                  alt={division.imageAlt}
                  width={1280}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="aspect-video w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes + Courses List */}
      <section className="bg-[var(--t-card)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[var(--t-ink)]">
              Key Outcomes for Learners &amp; Organisations
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {division.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--t-border)] bg-[var(--t-card)] p-4 text-sm text-[var(--t-ink)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent-text)]"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <h2 className="mt-14 font-display text-3xl font-bold text-[var(--t-ink)]">
            Programmes &amp; Services in Division {division.number}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {division.courses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--t-surface)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]">
                      {course.track}
                    </span>
                    <span className="text-xs font-medium text-[var(--t-accent-text)]">
                      {course.format}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--t-ink)]">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--t-muted)]">
                    {course.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[var(--t-border)] pt-4 text-sm text-[var(--t-ink)]">
                    {course.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent-text)]"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--t-border)] pt-4 text-xs text-[var(--t-muted)]">
                  <div className="flex flex-col gap-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
                      {course.audience}
                    </span>
                  </div>
                  <a
                    href="#enquiry-form"
                    className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[var(--t-accent)] px-4 py-2 text-xs font-semibold text-[var(--t-accent-fg)] hover:bg-[var(--t-accent-hover)]"
                  >
                    Enquire for {course.title}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-filled Consultation Form */}
      <section className="border-t border-[var(--t-border)] bg-[var(--t-page-bg)] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Suspense
            fallback={
              <div className="h-[520px] animate-pulse rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)]" />
            }
          >
            <ConsultationForm defaultDivision={division.title} />
          </Suspense>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--t-border)] pt-6">
            {prevDivision ? (
              <Link
                href={`/services/${prevDivision.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--t-ink)] hover:text-[var(--t-accent-text)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {prevDivision.number} · {prevDivision.shortTitle}
              </Link>
            ) : (
              <span />
            )}
            {nextDivision && (
              <Link
                href={`/services/${nextDivision.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--t-ink)] hover:text-[var(--t-accent-text)]"
              >
                {nextDivision.number} · {nextDivision.shortTitle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
