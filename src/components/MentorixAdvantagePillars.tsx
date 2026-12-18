"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Compass,
  Globe2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface PillarMeta {
  icon: typeof Clock;
  eyebrow: string;
  highlights: string[];
  ctaHref: string;
  ctaLabel: string;
}

const PILLAR_META: Record<string, PillarMeta> = {
  "01": {
    icon: Clock,
    eyebrow: "UAE Working Professionals",
    highlights: [
      "Evenings (18:30+ GST)",
      "Weekend Cohorts",
      "Al Karama + Live Online",
      "Corporate On-Site",
    ],
    ctaHref: "/services/professional-corporate-ai",
    ctaLabel: "Explore Executive Formats",
  },
  "02": {
    icon: Layers,
    eyebrow: "All Milestones · 1 Roof",
    highlights: [
      "Trending AI & Corporate",
      "NRI India Admissions",
      "Online Degrees & Study Abroad",
      "MOFA & MOE Attestation",
    ],
    ctaHref: "/services",
    ctaLabel: "View All 5 Divisions",
  },
  "03": {
    icon: Compass,
    eyebrow: "Bespoke Advisory",
    highlights: [
      "Profile & Goal Audit",
      "Verified Shortlisting",
      "Budget & Timeline Fit",
      "Guided Enrolment",
    ],
    ctaHref: "/contact#enquiry-form",
    ctaLabel: "Book 1-on-1 Roadmap",
  },
  "04": {
    icon: ShieldCheck,
    eyebrow: "Subject Specialists",
    highlights: [
      "Practitioner AI Trainers",
      "NRI / CIWG Quota Advisors",
      "MOFA & MOE Specialists",
      "School Curriculum Mentors",
    ],
    ctaHref: "/about",
    ctaLabel: "See Our Standards",
  },
  "05": {
    icon: Globe2,
    eyebrow: "GCC + Global Alignment",
    highlights: [
      "UAE Job-Market Skills",
      "Pre-Checked Accreditation",
      "20+ Destinations",
      "Al Karama Campus",
    ],
    ctaHref: "/services/attestation-equivalency",
    ctaLabel: "Recognition Guidance",
  },
};

export function MentorixAdvantagePillars() {
  const pillars = siteConfig.advantages;
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      aria-labelledby="advantage-pillars-heading"
      className="bg-[var(--t-card)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
              Why Professionals &amp; Families Choose Mentorix
            </p>
            <h2
              id="advantage-pillars-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--t-ink)] sm:text-4xl lg:text-[42px]"
            >
              Learn. Apply. Qualify. Advance
              <span className="text-[var(--t-accent)]">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[var(--t-muted)]">
            Every pillar below stays visible—hover or select any panel to inspect
            timetables, admissions pathways, and advisory depth.
          </p>
        </div>

        {/* Desktop: 5 Expanding Horizontal Accordion Blades */}
        <div className="mt-10 hidden h-[430px] gap-3 lg:flex">
          {pillars.map((pillar, idx) => {
            const isActive = idx === activeIdx;
            const meta = PILLAR_META[pillar.number] ?? PILLAR_META["01"];
            const Icon = meta.icon;

            return (
              <div
                key={pillar.number}
                onMouseEnter={() => setActiveIdx(idx)}
                className={cn(
                  "group relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-[flex-grow,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive
                    ? "flex-[2.85] border-[var(--t-accent)] bg-[var(--t-dark-band)] text-white shadow-xl"
                    : "flex-[1] border-[var(--t-border)] bg-[var(--t-surface-soft)] text-[var(--t-ink)] hover:border-[var(--t-accent)]/60 hover:bg-[var(--t-surface)]/40"
                )}
              >
                {/* Watermarked background numeral in expanded blade */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 right-5 select-none font-display text-[150px] font-bold leading-none text-white/[0.06]"
                  >
                    {pillar.number}
                  </span>
                )}

                <button
                  type="button"
                  aria-expanded={isActive}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      e.preventDefault();
                      setActiveIdx((idx + 1) % pillars.length);
                    } else if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      setActiveIdx((idx - 1 + pillars.length) % pillars.length);
                    }
                  }}
                  className="relative z-10 flex flex-1 cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--t-accent)] focus-visible:ring-offset-2"
                >
                  {/* Top Header Strip */}
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                        isActive
                          ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)] shadow-sm"
                          : "bg-[var(--t-dark-band)] text-[var(--t-dark-band-fg)]"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <span
                      className={cn(
                        "font-mono text-xs font-bold tracking-wider transition-colors",
                        isActive
                          ? "text-[var(--t-dark-band-accent)]"
                          : "text-[var(--t-accent-text)]"
                      )}
                    >
                      {pillar.number}
                    </span>
                  </div>

                  {/* Middle Content: Compact Title vs Full Expanded Editorial View */}
                  <div className="my-auto w-full py-4">
                    <p
                      className={cn(
                        "text-[11px] font-semibold uppercase tracking-wider transition-colors",
                        isActive
                          ? "text-[var(--t-dark-band-eyebrow)]"
                          : "text-[var(--t-accent-text)]"
                      )}
                    >
                      {meta.eyebrow}
                    </p>

                    <h3
                      className={cn(
                        "mt-2 font-display font-bold leading-snug tracking-tight transition-all duration-300",
                        isActive
                          ? "text-2xl text-white xl:text-[26px]"
                          : "text-lg text-[var(--t-ink)]"
                      )}
                    >
                      {pillar.title}
                    </h3>

                    {isActive && (
                      <div className="mt-3 space-y-4">
                        <p className="max-w-lg text-sm leading-relaxed text-[var(--t-dark-band-muted)]">
                          {pillar.description}
                        </p>

                        <div className="grid grid-cols-2 gap-2">
                          {meta.highlights.map((item) => (
                            <div
                              key={item}
                              className="rounded-xl border border-white/12 bg-[var(--t-dark-band-elevated)]/70 px-3 py-2 text-xs font-medium text-white"
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </button>

                {/* Bottom Action / Hint */}
                <div
                  className={cn(
                    "relative z-10 flex items-center justify-between border-t pt-4",
                    isActive ? "border-white/15" : "border-[var(--t-border)]/70"
                  )}
                >
                  {isActive ? (
                    <Link
                      href={meta.ctaHref}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-4 py-2 text-xs font-bold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)]"
                    >
                      {meta.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--t-muted)] transition-colors group-hover:text-[var(--t-accent-text)]"
                    >
                      Inspect pillar
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet: Crisp Tap-to-Expand Interactive Pillar Accordion */}
        <div className="mt-8 space-y-3 lg:hidden">
          {pillars.map((pillar, idx) => {
            const isOpen = idx === activeIdx;
            const meta = PILLAR_META[pillar.number] ?? PILLAR_META["01"];
            const Icon = meta.icon;

            return (
              <div
                key={pillar.number}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-colors duration-300",
                  isOpen
                    ? "border-[var(--t-accent)] bg-[var(--t-dark-band)] text-white shadow-md"
                    : "border-[var(--t-border)] bg-[var(--t-surface-soft)] text-[var(--t-ink)]"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIdx(idx)}
                  className="flex min-h-[64px] w-full items-center justify-between gap-3 px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--t-accent)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                        isOpen
                          ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                          : "bg-[var(--t-dark-band)] text-[var(--t-dark-band-fg)]"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "font-mono text-[10px] font-bold uppercase tracking-wider",
                          isOpen
                            ? "text-[var(--t-dark-band-accent)]"
                            : "text-[var(--t-accent-text)]"
                        )}
                      >
                        {pillar.number} · {meta.eyebrow}
                      </p>
                      <h3
                        className={cn(
                          "mt-0.5 font-display text-base font-bold leading-snug sm:text-lg",
                          isOpen ? "text-white" : "text-[var(--t-ink)]"
                        )}
                      >
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-300",
                      isOpen
                        ? "rotate-180 text-[var(--t-dark-band-accent)]"
                        : "text-[var(--t-muted)]"
                    )}
                  />
                </button>

                <div
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 border-t border-white/15 px-4 pb-5 pt-4">
                      <p className="text-sm leading-relaxed text-[var(--t-dark-band-muted)]">
                        {pillar.description}
                      </p>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {meta.highlights.map((item) => (
                          <div
                            key={item}
                            className="rounded-xl border border-white/12 bg-[var(--t-dark-band-elevated)]/70 px-3 py-2 text-xs font-medium text-white"
                          >
                            {item}
                          </div>
                        ))}
                      </div>

                      <Link
                        href={meta.ctaHref}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-4 py-2 text-xs font-bold text-[var(--t-accent-fg)]"
                      >
                        {meta.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
