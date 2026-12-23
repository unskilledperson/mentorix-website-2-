"use client";

import { useState, type CSSProperties } from "react";
import { Pause, Play, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type StoryItem = (typeof siteConfig.testimonials)[number];

interface HighlightTickerItem {
  badge: string;
  headline: string;
  detail: string;
}

interface NoteVisualStyle {
  tintHex: string;
  tapeTintHex: string;
  rotateClass: string;
  tapeRotateClass: string;
}

const STICKY_NOTE_PALETTE: NoteVisualStyle[] = [
  {
    tintHex: "#f5c542", // warm butter note
    tapeTintHex: "#e8544a",
    rotateClass: "-rotate-[1.6deg]",
    tapeRotateClass: "-rotate-[2.5deg]",
  },
  {
    tintHex: "#69baf7", // Mentorix sky ice note
    tapeTintHex: "#0f1e3c",
    rotateClass: "rotate-[1.5deg]",
    tapeRotateClass: "rotate-[2deg]",
  },
  {
    tintHex: "#f07b6e", // soft coral blush note
    tapeTintHex: "#69baf7",
    rotateClass: "-rotate-[1.1deg]",
    tapeRotateClass: "-rotate-[1.8deg]",
  },
  {
    tintHex: "#48b89f", // fresh mint sage note
    tapeTintHex: "#f5c542",
    rotateClass: "rotate-[1.8deg]",
    tapeRotateClass: "rotate-[2.4deg]",
  },
];

const HIGHLIGHT_TABS_ROTATION = [
  "-rotate-[1deg]",
  "rotate-[1deg]",
  "-rotate-[0.8deg]",
  "rotate-[1.2deg]",
];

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

function HandDrawnUnderline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 16"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full text-[var(--t-accent)]"
    >
      <path
        d="M3 10.5C58 4.2 142 2.8 257 8.4"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M24 13.5C92 10.2 178 9.4 238 12.2"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HandDrawnStars() {
  return (
    <div
      className="flex items-center gap-0.5 text-[var(--t-accent)]"
      aria-label="5 out of 5 stars"
    >
      {[0, 1, 2, 3, 4].map((idx) => (
        <svg
          key={idx}
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-4 w-4 shrink-0"
          style={{
            transform: `rotate(${idx % 2 === 0 ? "-4deg" : "4deg"})`,
          }}
        >
          <path
            d="M10 1.8L12.35 6.8L17.8 7.55L13.75 11.35L14.75 16.8L10 14.15L5.25 16.8L6.25 11.35L2.2 7.55L7.65 6.8L10 1.8Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}

function HandDrawnQuoteMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 24"
      fill="none"
      className="h-5 w-7 shrink-0 text-[var(--t-accent)]/70"
    >
      <path
        d="M12.5 4C7.5 6.2 4.5 10.3 4.5 15.2C4.5 18.4 6.8 20.5 9.6 20.5C12.2 20.5 14 18.6 14 16.2C14 13.9 12.3 12.2 10 12.2C9.2 12.2 8.6 12.4 8.2 12.6C8.8 9.6 10.8 7.4 13.8 5.9L12.5 4ZM26.5 4C21.5 6.2 18.5 10.3 18.5 15.2C18.5 18.4 20.8 20.5 23.6 20.5C26.2 20.5 28 18.6 28 16.2C28 13.9 26.3 12.2 24 12.2C23.2 12.2 22.6 12.4 22.2 12.6C22.8 9.6 24.8 7.4 27.8 5.9L26.5 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function StoryStickyNoteCard({
  story,
  index,
}: {
  story: StoryItem;
  index: number;
}) {
  const palette = STICKY_NOTE_PALETTE[index % STICKY_NOTE_PALETTE.length];

  const noteStyle: CSSProperties = {
    backgroundColor: `color-mix(in srgb, ${palette.tintHex} 14%, var(--t-card))`,
    borderColor: `color-mix(in srgb, ${palette.tintHex} 40%, var(--t-border))`,
  };

  const tapeStyle: CSSProperties = {
    backgroundColor: `color-mix(in srgb, ${palette.tapeTintHex} 36%, color-mix(in srgb, var(--t-card) 58%, transparent))`,
    borderColor: `color-mix(in srgb, ${palette.tintHex} 35%, transparent)`,
  };

  return (
    <figure
      style={noteStyle}
      className={cn(
        "group/note relative flex w-[310px] shrink-0 flex-col justify-between rounded-sm rounded-tl-md rounded-tr-md rounded-bl-md border p-6 pt-7 shadow-[0_10px_24px_-12px_rgba(15,30,60,0.22),0_3px_8px_-3px_rgba(15,30,60,0.1)] transition-all duration-300 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_18px_36px_-14px_rgba(15,30,60,0.28)] sm:w-[400px]",
        palette.rotateClass
      )}
    >
      {/* Translucent Washi Masking Tape */}
      <span
        aria-hidden="true"
        style={tapeStyle}
        className={cn(
          "pointer-events-none absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-[2px] border-x border-dashed shadow-xs backdrop-blur-[2px] transition-transform duration-300 group-hover/note:scale-105",
          palette.tapeRotateClass
        )}
      />

      <div>
        {/* Top Row: Hand-drawn 5 Stars + Category Pin Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <HandDrawnStars />
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--t-border)]/70 bg-[var(--t-card)]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--t-ink)]">
            <ShieldCheck
              className="h-3 w-3 text-[var(--t-accent-text)]"
              aria-hidden="true"
            />
            {story.category}
          </span>
        </div>

        {/* Hand-drawn Quote */}
        <div className="mt-4 flex items-start gap-2.5">
          <HandDrawnQuoteMark />
          <blockquote className="font-display text-[15.5px] leading-relaxed text-[var(--t-ink)] sm:text-[17px]">
            {story.quote}
          </blockquote>
        </div>
      </div>

      {/* Author Sign-off */}
      <figcaption className="mt-5 flex items-center gap-3 border-t border-dashed border-[var(--t-ink)]/20 pt-4 pr-4">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--t-dark-band)] font-mono text-xs font-bold text-[var(--t-dark-band-fg)] ring-2 ring-[var(--t-card)]/70">
          {getInitials(story.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-[var(--t-ink)]">
            {story.name}
          </p>
          <p className="truncate text-xs text-[var(--t-muted)]">{story.role}</p>
        </div>
      </figcaption>

      {/* Tactile Dog-Ear Folded Bottom-Right Corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-5 w-5"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--t-ink) 16%, transparent) 50%, var(--t-page-bg) 50%)",
          borderTopLeftRadius: "4px",
        }}
      />
    </figure>
  );
}

function HighlightStickyTab({
  item,
  index,
}: {
  item: HighlightTickerItem;
  index: number;
}) {
  const palette =
    STICKY_NOTE_PALETTE[(index + 1) % STICKY_NOTE_PALETTE.length];
  const tilt = HIGHLIGHT_TABS_ROTATION[index % HIGHLIGHT_TABS_ROTATION.length];

  return (
    <div
      style={{
        backgroundColor: `color-mix(in srgb, ${palette.tintHex} 10%, var(--t-surface-soft))`,
        borderColor: `color-mix(in srgb, ${palette.tintHex} 32%, var(--t-border))`,
      }}
      className={cn(
        "relative flex w-[290px] shrink-0 flex-col justify-between rounded-md border p-5 pt-6 shadow-xs transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:shadow-md sm:w-[340px]",
        tilt
      )}
    >
      {/* Tiny Pushpin Dot */}
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-3.5 h-2.5 w-2.5 rounded-full bg-[var(--t-accent)] shadow-inner ring-2 ring-[var(--t-card)]/80"
      />

      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--t-accent-text)]">
        <Sparkles className="h-3 w-3" aria-hidden="true" />
        {item.badge}
      </span>
      <p className="mt-2 font-display text-base font-bold leading-snug text-[var(--t-ink)]">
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
      id="learner-stories"
      aria-labelledby="learner-stories-heading"
      className="relative scroll-mt-32 overflow-hidden bg-[var(--t-page-bg)] py-16 sm:py-20 lg:py-24"
    >
      {/* Tactile Pinboard Dot-Grid Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--t-ink) 12%, transparent) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)] shadow-xs">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Learner &amp; Parent Pinboard
            </span>
            <h2
              id="learner-stories-heading"
              className="mt-3.5 font-display text-3xl font-bold tracking-tight text-[var(--t-ink)] sm:text-4xl lg:text-[42px]"
            >
              Trusted Across{" "}
              <span className="relative inline-block">
                Dubai &amp; the GCC
                <HandDrawnUnderline />
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--t-muted)] sm:text-base">
              Real sticky notes from UAE working professionals, NRI families,
              and school parents — hover any note to straighten and read.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            className={cn(
              "inline-flex min-h-[42px] w-fit shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-xs transition-colors",
              isPaused
                ? "border-[var(--t-accent)] bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                : "border-[var(--t-border)] bg-[var(--t-card)] text-[var(--t-ink)] hover:border-[var(--t-accent)] hover:text-[var(--t-accent-text)]"
            )}
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Resume Notes
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                Pause Notes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Dual Counter-Moving Sticky-Note Review Streams */}
      <div
        data-paused={isPaused}
        className="mentorix-marquee-group mentorix-marquee-mask relative mt-8 space-y-2"
      >
        {/* Row 1: Taped Sticky Note Reviews (glides left; generous vertical padding prevents tilt/tape clipping) */}
        <div className="overflow-hidden py-5">
          <div className="mentorix-marquee-track-left">
            <div className="flex shrink-0 gap-6 pr-6">
              {stories.map((story, idx) => (
                <StoryStickyNoteCard
                  key={`r1-a-${story.name}`}
                  story={story}
                  index={idx}
                />
              ))}
            </div>
            <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
              {stories.map((story, idx) => (
                <StoryStickyNoteCard
                  key={`r1-b-${story.name}`}
                  story={story}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Pinned Outcome Memo Tabs (glides right) */}
        <div className="overflow-hidden py-3">
          <div className="mentorix-marquee-track-right">
            <div className="flex shrink-0 gap-5 pr-5">
              {PARENT_AND_OUTCOME_HIGHLIGHTS.map((item, idx) => (
                <HighlightStickyTab
                  key={`r2-a-${item.badge}`}
                  item={item}
                  index={idx}
                />
              ))}
            </div>
            <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
              {PARENT_AND_OUTCOME_HIGHLIGHTS.map((item, idx) => (
                <HighlightStickyTab
                  key={`r2-b-${item.badge}`}
                  item={item}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Anchored 4-Metric Proof Bar */}
      <div className="relative mx-auto mt-8 max-w-7xl px-4 sm:px-6">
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