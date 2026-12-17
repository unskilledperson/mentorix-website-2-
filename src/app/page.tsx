import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};
import { siteConfig } from "@/data/site";
import { ScrollVideoHero } from "@/components/ScrollVideoHero";
import { TrendingCoursesCarousel } from "@/components/TrendingCoursesCarousel";
import { ServicesStickyShowcase } from "@/components/ServicesStickyShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* 1. Full-Size Lenis Animated Scrolling Study Cohort Video Hero */}
      <ScrollVideoHero />

      {/* 2. Editorial Statement Band */}
      <section className="bg-[var(--t-card)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
              Who we are · Dubai, UAE
            </p>
            <h2 className="mt-4 max-w-5xl font-display text-2xl font-bold leading-snug tracking-tight text-[var(--t-ink)] sm:text-4xl lg:text-[42px] lg:leading-[1.2]">
              We turn career ambition into measurable progress. Where workplace{" "}
              <span className="text-[var(--t-accent-text)]">AI &amp; logistics mastery</span>,{" "}
              <span className="text-[var(--t-accent-text)]">NRI &amp; global admissions</span>,
              and <span className="text-[var(--t-accent-text)]">UAE credential services</span>{" "}
              meet under one trusted roof.
            </h2>

            <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[var(--t-border)] pt-7 md:flex-row md:items-center">
              <p className="max-w-2xl text-base leading-relaxed text-[var(--t-muted)]">
                “{siteConfig.coreBelief}” — {siteConfig.commitment}
              </p>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-5 py-2.5 text-sm font-semibold text-[var(--t-ink)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent-text)]"
              >
                More About Mentorix
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Connected Carousel for 10 Trending AI & Corporate Courses */}
      <TrendingCoursesCarousel />

      {/* 4. Lenis Sticky Showcase for Five Specialist Divisions */}
      <ServicesStickyShowcase />

      {/* 5. The Mentorix Advantage */}
      <section className="bg-[var(--t-card)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
              The Mentorix Advantage
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--t-ink)] sm:text-4xl">
              Learn. Apply. Qualify. Advance
              <span className="text-[var(--t-accent)]">.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.advantages.map((item) => (
              <Reveal key={item.number}>
                <div className="h-full rounded-2xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-6 transition-colors hover:border-[var(--t-accent)]">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--t-dark-band)] font-mono text-xs font-bold text-white">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--t-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--t-muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="bg-[var(--t-page-bg)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
              Learner &amp; Parent Stories
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--t-ink)] sm:text-4xl">
              Trusted Across Dubai &amp; the GCC
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {siteConfig.testimonials.map((item) => (
              <Reveal key={item.name}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-6 shadow-xs">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Quote className="h-6 w-6 text-[var(--t-accent)]" aria-hidden="true" />
                      <span className="rounded-full bg-[var(--t-surface)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]">
                        {item.category}
                      </span>
                    </div>
                    <blockquote className="mt-4 text-base leading-relaxed text-[var(--t-ink)]">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 border-t border-[var(--t-border)] pt-4">
                    <p className="font-display text-sm font-bold text-[var(--t-ink)]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[var(--t-muted)]">{item.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="bg-[var(--t-card)] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--t-ink)] sm:text-4xl">
              Clear Answers Before You Enrol
            </h2>
          </div>
          <div className="mt-10">
            <FaqAccordion items={siteConfig.faqs} />
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="bg-[var(--t-page-bg)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-3xl bg-[var(--t-dark-band)] p-8 text-white shadow-lg sm:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)]">
                  {siteConfig.tagline}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                  Ready to Build Your Next Skill or Admission Milestone?
                </h2>
                <p className="mt-3 text-base text-[var(--t-dark-band-muted)]">
                  Speak directly with an advisor in Al Karama, Dubai or online — for
                  corporate AI upskilling, logistics training, NRI India admissions,
                  online degrees, study abroad, tuition, or attestation.
                </p>
              </div>
              <Link
                href="/contact#enquiry-form"
                className="inline-flex min-h-[48px] w-fit items-center gap-2 rounded-full bg-[var(--t-accent)] px-6 py-3 text-sm font-bold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)]"
              >
                Enquire Today
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
