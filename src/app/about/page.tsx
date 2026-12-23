import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Target, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mentorix Institute in Al Karama, Dubai — our vision, mission, principles, and six specialist divisions serving UAE professionals and students.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Mentorix Institute",
    description:
      "Learn about Mentorix Institute in Al Karama, Dubai — our vision, mission, principles, and six specialist divisions.",
    url: "/about",
    images: ["/images/heroes/hero-about.jpg"],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero with Unique About Image */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-hero-bg)] py-14 text-[var(--t-hero-fg)] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                About Mentorix Institute
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                One Institution for Career Mastery &amp; Global Education
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[var(--t-hero-muted)]">
                Based in Al Karama, Dubai, Mentorix Institute serves working professionals,
                corporate teams, students, and NRI families across the UAE and GCC. Founded in{" "}
                {siteConfig.established}, our institution brings practical AI, logistics &amp;
                corporate upskilling together with transparent university admissions,
                tuition, and credential services.
              </p>
              <div className="mt-6 rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-5 text-[var(--t-ink)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                  Our Core Belief
                </p>
                <p className="mt-1 font-display text-xl font-bold">
                  “{siteConfig.coreBelief}”
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-2.5 shadow-lg">
                <Image
                  src="/images/heroes/hero-about.jpg"
                  alt="Mentorix Institute leadership and educators in Dubai campus"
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

      {/* Vision, Mission, Principles */}
      <section className="bg-[var(--t-card)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-7 sm:p-9">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--t-dark-band)] text-white">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[var(--t-ink)]">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--t-muted)]">
                {siteConfig.vision}
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--t-border)] bg-[var(--t-dark-band)] p-7 text-white sm:p-9">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--t-accent)] text-[var(--t-accent-fg)]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--t-dark-band-muted)]">
                {siteConfig.mission}
              </p>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-display text-3xl font-bold text-[var(--t-ink)]">
              Our Three Principles
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {siteConfig.principles.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-6 shadow-xs"
                >
                  <ShieldCheck className="h-6 w-6 text-[var(--t-accent-text)]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--t-ink)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--t-muted)]">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-6 sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-[var(--t-ink)]">
                Explore Our Six Specialist Divisions
              </h2>
              <p className="mt-1 text-sm text-[var(--t-muted)]">
                See how our corporate AI, logistics &amp; supply chain, university admissions
                &amp; distance education, language &amp; study abroad, school tuition, and
                attestation teams work together.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] hover:bg-[var(--t-accent-hover)]"
            >
              Browse All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
