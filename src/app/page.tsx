import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Quote,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeroKineticHeadline } from "@/components/HeroKineticHeadline";
import { HomeHeroMedia } from "@/components/HomeHeroMedia";
import { TrendingCoursesCarousel } from "@/components/TrendingCoursesCarousel";
import { ServicesAnimatedList } from "@/components/ServicesAnimatedList";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* 1. Theme-Responsive Hero with 5 High-Res Pictures + Unblurred Pathway Video */}
      <section className="relative border-b border-[var(--t-border)] bg-[var(--t-hero-bg)] pb-12 pt-10 text-[var(--t-hero-fg)] transition-colors sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--t-border)] bg-[var(--t-card)]/90 px-3.5 py-1.5 text-xs font-semibold text-[var(--t-ink)] shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
                Al Karama, Dubai · UAE Working Professionals &amp; Families
              </div>

              <div className="mt-5">
                <HeroKineticHeadline />
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--t-hero-muted)] sm:text-lg">
                Mentorix Institute equips UAE professionals with trending AI, logistics,
                and corporate skills — and guides families through NRI admissions to
                India, accredited online degrees, study abroad, Grades 7–12 tuition, and
                MOFA attestation.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/services/professional-corporate-ai"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--t-accent)] px-6 py-3 text-sm font-bold text-[var(--t-accent-fg)] shadow-sm transition-colors hover:bg-[var(--t-accent-hover)]"
                >
                  Explore Trending AI Courses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-6 py-3 text-sm font-semibold text-[var(--t-ink)] transition-colors hover:border-[var(--t-accent)]"
                >
                  <CalendarCheck className="h-4 w-4 text-[var(--t-accent-text)]" aria-hidden="true" />
                  Book Free Consultation
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[var(--t-hero-fg)] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--t-accent-text)]" aria-hidden="true" />
                  Evening &amp; Weekend UAE Cohorts
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--t-accent-text)]" aria-hidden="true" />
                  In-Centre &amp; Hybrid Online
                </span>
              </div>
            </div>

            {/* Right 5 High-Res Hero Pictures + Sharp Unblurred Video Showcase */}
            <div className="lg:col-span-6">
              <HomeHeroMedia />
            </div>
          </div>

          {/* Bottom Hero Stats Strip */}
          <dl className="mt-12 grid grid-cols-2 gap-4 border-t border-[var(--t-border)] pt-8 sm:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--t-hero-muted)]">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[var(--t-hero-fg)] sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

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

      {/* 4. Services Animated Dropdown List */}
      <section className="bg-[var(--t-page-bg)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                Our Expertise · 5 Divisions
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--t-ink)] sm:text-4xl lg:text-5xl">
                Five divisions<span className="text-[var(--t-accent)]">.</span> One
                trusted partner<span className="text-[var(--t-accent)]">.</span>
              </h2>
              <p className="mt-3 text-base text-[var(--t-muted)]">
                Tap any division below to expand its programmes, delivery formats, and
                outcomes — or jump to its dedicated page.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)]"
            >
              Open Full Services Hub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ServicesAnimatedList />
        </div>
      </section>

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
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B8D5E6]">
                  {siteConfig.tagline}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                  Ready to Build Your Next Skill or Admission Milestone?
                </h2>
                <p className="mt-3 text-base text-[#DCE8F5]">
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
