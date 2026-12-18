"use client";

import { useState } from "react";
import { Pause, Play, Quote, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type StoryItem = (typeof siteConfig.testimonials)[number];

interface HighlightTickerItem {
  badge: string;
  headline: string;
  detail: string;
}

const PARENT_AND_OUTCOME_HIGHLIGHTS: HighlightTickerItem[] = [
  {
    badge: "UAE Working Professionals",
    headline: "Apply AI & Power BI at work from Week 1",
    detail: "Evening & weekend sessions tailored around full-time Dubai schedules.",
  },
  {
    badge: "NRI Families in GCC",
    headline: "Clear NRI / CIWG quota & documentation roadmaps",
    detail: "Personalised Indian engineering, medical & management admissions advice.",
  },
  {
    badge: "MOE & MOFA Compliance",
    headline: "Degree recognition checked before enrolment",
    detail: "End-to-end attestation, embassy legalisation & UAE equivalency filing.",
  },
  {
    badge: "Parent Weekly Updates",
    headline: "Structured IGCSE, CBSE, IB & ICSE coaching",
    detail: "Small focused batches with regular progress check-ins for parents.",
  },
];

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function StoryMarqueeCard({ story }: { story: StoryItem }) {
  return (
    <figure className="group/card relative flex w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--t-accent)] hover:shadow-md sm:w-[410px]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[var(--t-accent)] via-[var(--t-accent)]/50 to-transparent opacity-60 transition-opacity group-hover/card:opacity-100"
      />

      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--t-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--t-ink)]">
            <ShieldCheck
              className="h-3.5 w-3.5 text-[var(--t-accent-text)]"
              aria-hidden="true"
            />
            {story.category}
          </span>
          <Quote
            className="h-5 w-5 text-[var(--t-accent)]/80"
            aria-hidden="true"
          />
        </div>

        <blockquote className="mt-4 font-display text-base leading-relaxed text-[var(--t-ink)] sm:text-[17px]">
          “{story.quote}”
        </blockquote>
      </div>

      <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--t-border)]/80 pt-4">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--t-dark-band)] font-mono text-xs font-bold text-[var(--t-dark-band-fg)]">
          {getInitials(story.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-[var(--t-ink)]">
            {story.name}
          </p>
          <p className="truncate text-xs text-[var(--t-muted)]">{story.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

function HighlightMarqueeCard({ item }: { item: HighlightTickerItem }) {
  return (
    <div className="flex w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-5 transition-colors hover:border-[var(--t-accent)] sm:w-[340px]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--t-accent-text)]">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          {item.badge}
        </span>
      </div>
      <p className="mt-2.5 font-display text-base font-bold leading-snug text-[var(--t-ink)]">
        {item.headline}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[var(--t-muted)]">
        {item.detail}
      </p>
    </div>
  );
}

export function LearnerStoriesMarquee() {
  const [isPaused, setIsPaused] = useState(false);
  const stories = siteConfig.testimonials;

  return (
    <section
      aria-labelledby="learner-stories-heading"
      className="overflow-hidden bg-[var(--t-page-bg)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
              Learner &amp; Parent Stories
            </p>
            <h2
              id="learner-stories-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--t-ink)] sm:text-4xl lg:text-[42px]"
            >
              Trusted Across Dubai &amp; the GCC
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--t-muted)] sm:text-base">
              Real voices from UAE working professionals, NRI families, and school
              parents — hover any card to pause and read.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            className={cn(
              "inline-flex min-h-[42px] w-fit shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
              isPaused
                ? "border-[var(--t-accent)] bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                : "border-[var(--t-border)] bg-[var(--t-card)] text-[var(--t-ink)] hover:border-[var(--t-accent)] hover:text-[var(--t-accent-text)]"
            )}
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Resume Stream
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                Pause Stream
              </>
            )}
          </button>
        </div>
      </div>

      {/* Dual Counter-Moving GPU Marquee Stream */}
      <div
        data-paused={isPaused}
        className="mentorix-marquee-group mentorix-marquee-mask relative mt-10 space-y-5"
      >
        {/* Row 1: Primary Learner & Parent Stories (glides left) */}
        <div className="overflow-hidden py-1">
          <div className="mentorix-marquee-track-left">
            <div className="flex shrink-0 gap-5 pr-5">
              {stories.map((story) => (
                <StoryMarqueeCard key={`r1-a-${story.name}`} story={story} />
              ))}
            </div>
            <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
              {stories.map((story) => (
                <StoryMarqueeCard key={`r1-b-${story.name}`} story={story} />
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Family & Career Outcomes Ticker (glides right) */}
        <div className="overflow-hidden py-1">
          <div className="mentorix-marquee-track-right">
            <div className="flex shrink-0 gap-5 pr-5">
              {PARENT_AND_OUTCOME_HIGHLIGHTS.map((item) => (
                <HighlightMarqueeCard key={`r2-a-${item.badge}`} item={item} />
              ))}
            </div>
            <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
              {PARENT_AND_OUTCOME_HIGHLIGHTS.map((item) => (
                <HighlightMarqueeCard key={`r2-b-${item.badge}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Anchored 4-Metric Proof Bar */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-5 shadow-xs sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[var(--t-border)] sm:p-6">
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.label}
              className="group flex flex-col items-start px-2 py-1 sm:items-center sm:px-4 sm:text-center"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-[var(--t-ink)] transition-colors group-hover:text-[var(--t-accent-text)] sm:text-3xl">
                {stat.value}
              </span>
              <span className="mt-1 text-xs font-medium text-[var(--t-muted)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
