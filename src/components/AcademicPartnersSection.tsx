import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Building2, CheckCircle2, Globe2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

interface AcademicPartnersSectionProps {
  id?: string;
}

export function AcademicPartnersSection({
  id = "academic-partners",
}: AcademicPartnersSectionProps) {
  const partners = siteConfig.academicPartners;
  const isSingleFeatured = partners.length === 1;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-y border-[var(--t-border)] bg-[var(--t-page-bg)] py-9 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                <Award className="h-3 w-3" aria-hidden="true" />
                Official Academic Partners
              </span>
              <h2
                id={`${id}-heading`}
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--t-ink)] sm:text-3xl"
              >
                Recognised Academic &amp; Training Alliances
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--t-muted)] sm:text-sm">
              Trusted institutional partnerships delivering career-ready training and
              recognised certification pathways.
            </p>
          </div>

          {isSingleFeatured ? (
            <div className="mt-5 grid gap-5 lg:grid-cols-12">
              {/* Featured Partner Card (enlarged logo plinth, compact card height) */}
              {partners.map((partner) => (
                <article
                  key={partner.id}
                  className="flex flex-col justify-between gap-5 rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-4 shadow-sm sm:p-5 md:flex-row md:items-center lg:col-span-8"
                >
                  {/* Large High-Contrast Emblem Plinth */}
                  <div className="flex shrink-0 items-center justify-center rounded-2xl border border-[var(--t-border)]/70 bg-white p-2.5 shadow-xs md:w-64 lg:w-72 md:self-stretch">
                    <Image
                      src={partner.logo}
                      alt={partner.logoAlt}
                      width={320}
                      height={311}
                      sizes="(max-width: 768px) 220px, 280px"
                      className="h-44 w-auto object-contain sm:h-48 md:h-52"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--t-accent)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--t-accent-fg)]">
                          {partner.relationship}
                        </span>
                        <span className="rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--t-ink)]">
                          {partner.badge}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[var(--t-ink)]">
                        {partner.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--t-muted)]">
                        {partner.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5 border-t border-[var(--t-border)] pt-3 text-xs text-[var(--t-ink)] sm:text-sm">
                        {partner.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--t-accent-text)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <Link
                        href={partner.ctaHref}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--t-dark-band)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--t-accent)] hover:text-[var(--t-accent-fg)] sm:text-sm"
                      >
                        {partner.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/contact#enquiry-form"
                        className="inline-flex min-h-[40px] items-center rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-4 py-2 text-xs font-semibold text-[var(--t-ink)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent-text)] sm:text-sm"
                      >
                        Enquire Now
                      </Link>
                    </div>
                  </div>
                </article>
              ))}

              {/* Compact Companion Expanding Network Card */}
              <aside className="flex flex-col justify-between rounded-3xl bg-[var(--t-dark-band)] p-5 text-white shadow-sm sm:p-6 lg:col-span-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[var(--t-dark-band-accent)] ring-1 ring-white/15">
                      <Globe2 className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)]">
                      Expanding Network
                    </p>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug sm:text-xl">
                    University Ties Across 20+ Countries
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--t-dark-band-muted)] sm:text-sm">
                    Alongside G-TEC Education, our admissions and credential teams
                    coordinate with accredited universities across India, UK, USA,
                    Canada, Australia &amp; Europe.
                  </p>
                </div>

                <div className="mt-4 border-t border-white/15 pt-4">
                  <Link
                    href="/contact#enquiry-form"
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[var(--t-accent)] px-4 py-2 text-xs font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)] sm:text-sm"
                  >
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Academic Partnership Enquiry
                  </Link>
                </div>
              </aside>
            </div>
          ) : (
            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {partners.map((partner) => (
                <article
                  key={partner.id}
                  className="flex flex-col justify-between rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-5 shadow-sm"
                >
                  <div>
                    <div className="flex h-44 items-center justify-center rounded-2xl border border-[var(--t-border)]/70 bg-white p-3">
                      <Image
                        src={partner.logo}
                        alt={partner.logoAlt}
                        width={260}
                        height={252}
                        sizes="240px"
                        className="h-36 w-auto object-contain"
                      />
                    </div>
                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--t-accent)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--t-accent-fg)]">
                        {partner.relationship}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-[var(--t-ink)]">
                      {partner.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--t-muted)]">
                      {partner.summary}
                    </p>
                  </div>
                  <Link
                    href={partner.ctaHref}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--t-accent-text)] hover:underline"
                  >
                    {partner.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
