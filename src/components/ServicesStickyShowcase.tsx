"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Layers, Sparkles } from "lucide-react";
import { serviceDivisions } from "@/data/services";

const STICKY_BASE_TOP_DESKTOP = 140;
const STICKY_STEP_DESKTOP = 8;
const STICKY_BASE_TOP_MOBILE = 118;
const STICKY_STEP_MOBILE = 7;

type CardSurfaceTone = "navy" | "white" | "ice";

const CARD_TONE_SEQUENCE: CardSurfaceTone[] = [
  "navy",
  "white",
  "ice",
  "white",
  "navy",
];

function getToneClasses(tone: CardSurfaceTone, isActive: boolean) {
  if (tone === "navy") {
    return {
      card: `bg-[var(--t-dark-band)] text-white ${
        isActive
          ? "border-[var(--t-dark-band-accent)] shadow-[0_-10px_28px_rgba(10,21,43,0.18),0_20px_42px_rgba(10,21,43,0.34)]"
          : "border-white/20 shadow-[0_-6px_18px_rgba(10,21,43,0.14),0_14px_30px_rgba(10,21,43,0.26)]"
      }`,
      badgeNum: isActive
        ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
        : "bg-white/15 text-white border border-white/25",
      eyebrow: "text-[var(--t-dark-band-eyebrow)]",
      heading: "text-white",
      body: "text-[var(--t-dark-band-muted)]",
      watermark: "text-white/[0.05]",
      modePill: "border-white/20 bg-white/10 text-[var(--t-dark-band-muted)]",
      modeIcon: "text-[var(--t-dark-band-accent)]",
      courseBoxWrap: "border-white/15 bg-white/[0.04]",
      courseTile:
        "border-white/20 bg-white/[0.08] hover:border-[var(--t-dark-band-accent)] hover:bg-white/[0.13]",
      courseTrack: "bg-white/15 text-[var(--t-dark-band-eyebrow)]",
      courseDuration: "text-[var(--t-dark-band-eyebrow)]/85",
      courseTitle: "text-white",
      divider: "border-white/15",
      outcomeText: "text-[var(--t-dark-band-muted)]",
      outcomeIcon: "text-[var(--t-dark-band-accent)]",
      primaryBtn:
        "bg-[var(--t-accent)] text-[var(--t-accent-fg)] hover:bg-[var(--t-accent-hover)]",
      secondaryBtn:
        "border-white/25 bg-white/10 text-white hover:border-[var(--t-dark-band-accent)] hover:bg-white/15",
      extraLink: "text-[var(--t-dark-band-eyebrow)] hover:text-white",
    };
  }

  if (tone === "ice") {
    return {
      card: `bg-[var(--t-surface)] text-[var(--t-ink)] ${
        isActive
          ? "border-[var(--t-accent)] shadow-[0_-10px_28px_rgba(15,30,60,0.08),0_20px_38px_rgba(15,30,60,0.14)]"
          : "border-[var(--t-border)] shadow-[0_-6px_18px_rgba(15,30,60,0.06),0_12px_26px_rgba(15,30,60,0.10)]"
      }`,
      badgeNum: isActive
        ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
        : "bg-[var(--t-dark-band)] text-white",
      eyebrow: "text-[var(--t-accent-text)]",
      heading: "text-[var(--t-ink)]",
      body: "text-[var(--t-muted)]",
      watermark: "text-[var(--t-ink)]/[0.045]",
      modePill: "border-[var(--t-border)] bg-[var(--t-card)] text-[var(--t-ink)]",
      modeIcon: "text-[var(--t-accent-text)]",
      courseBoxWrap: "border-[var(--t-border)] bg-[var(--t-card)]/60",
      courseTile:
        "border-[var(--t-border)] bg-[var(--t-card)] hover:border-[var(--t-accent)]",
      courseTrack: "bg-[var(--t-surface)] text-[var(--t-ink)]",
      courseDuration: "text-[var(--t-muted)]",
      courseTitle: "text-[var(--t-ink)]",
      divider: "border-[var(--t-border)]",
      outcomeText: "text-[var(--t-ink)]",
      outcomeIcon: "text-[var(--t-accent-text)]",
      primaryBtn:
        "bg-[var(--t-dark-band)] text-white hover:bg-[var(--t-accent)] hover:text-[var(--t-accent-fg)]",
      secondaryBtn:
        "border-[var(--t-border)] bg-[var(--t-card)] text-[var(--t-ink)] hover:border-[var(--t-accent)]",
      extraLink: "text-[var(--t-accent-text)]",
    };
  }

  return {
    card: `bg-[var(--t-card)] text-[var(--t-ink)] ${
      isActive
        ? "border-[var(--t-accent)] shadow-[0_-10px_28px_rgba(15,30,60,0.08),0_20px_38px_rgba(15,30,60,0.14)]"
        : "border-[var(--t-border)] shadow-[0_-6px_18px_rgba(15,30,60,0.06),0_12px_26px_rgba(15,30,60,0.10)]"
    }`,
    badgeNum: isActive
      ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
      : "bg-[var(--t-dark-band)] text-white",
    eyebrow: "text-[var(--t-accent-text)]",
    heading: "text-[var(--t-ink)]",
    body: "text-[var(--t-muted)]",
    watermark: "text-[var(--t-ink)]/[0.04]",
    modePill:
      "border-[var(--t-border)] bg-[var(--t-surface-soft)] text-[var(--t-ink)]",
    modeIcon: "text-[var(--t-accent-text)]",
    courseBoxWrap: "border-[var(--t-border)] bg-[var(--t-surface-soft)]/70",
    courseTile:
      "border-[var(--t-border)] bg-[var(--t-card)] hover:border-[var(--t-accent)]",
    courseTrack: "bg-[var(--t-surface)] text-[var(--t-ink)]",
    courseDuration: "text-[var(--t-muted)]",
    courseTitle: "text-[var(--t-ink)]",
    divider: "border-[var(--t-border)]",
    outcomeText: "text-[var(--t-ink)]",
    outcomeIcon: "text-[var(--t-accent-text)]",
    primaryBtn:
      "bg-[var(--t-dark-band)] text-white hover:bg-[var(--t-accent)] hover:text-[var(--t-accent-fg)]",
    secondaryBtn:
      "border-[var(--t-border)] bg-[var(--t-surface-soft)] text-[var(--t-ink)] hover:border-[var(--t-accent)]",
    extraLink: "text-[var(--t-accent-text)]",
  };
}

export function ServicesStickyShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardElsRef = useRef<(HTMLElement | null)[]>([]);
  const lastProgressRef = useRef<string>("0.08");
  const lastFrameScrollRef = useRef<number>(-1);
  const rafPendingRef = useRef<number | null>(null);
  const activeIndexRef = useRef<number>(0);
  const anchorTopsRef = useRef<number[]>([]);
  const isDesktopRef = useRef<boolean>(false);
  const boundsRef = useRef<{ startY: number; span: number }>({
    startY: 0,
    span: 1,
  });

  const applyScrollFrame = useRef<(scroll: number) => void>(() => {});
  applyScrollFrame.current = (scroll: number) => {
    if (Math.abs(scroll - lastFrameScrollRef.current) < 0.25) return;
    lastFrameScrollRef.current = scroll;

    const baseTop = isDesktopRef.current
      ? STICKY_BASE_TOP_DESKTOP
      : STICKY_BASE_TOP_MOBILE;
    const stepOffset = isDesktopRef.current
      ? STICKY_STEP_DESKTOP
      : STICKY_STEP_MOBILE;

    const bar = progressBarRef.current;
    if (bar) {
      const { startY, span } = boundsRef.current;
      const clamped = Math.max(0.08, Math.min(1, (scroll - startY) / span));
      const rounded = clamped.toFixed(3);
      if (rounded !== lastProgressRef.current) {
        lastProgressRef.current = rounded;
        bar.style.transform = `scaleY(${rounded})`;
      }
    }

    const tops = anchorTopsRef.current;
    if (tops.length === 0) return;

    let nextActive = 0;
    for (let i = 0; i < tops.length; i += 1) {
      const stickyThreshold = tops[i] - (baseTop + i * stepOffset + 90);
      if (scroll >= stickyThreshold) {
        nextActive = i;
      }
    }

    if (nextActive !== activeIndexRef.current) {
      activeIndexRef.current = nextActive;
      setActiveIndex(nextActive);
    }

    if (prefersReduced) {
      for (let i = 0; i < cardElsRef.current.length; i += 1) {
        const card = cardElsRef.current[i];
        if (card && card.style.transform) {
          card.style.transform = "";
        }
      }
      return;
    }

    const approachWindow = isDesktopRef.current ? 280 : 240;
    for (let i = 0; i < cardElsRef.current.length; i += 1) {
      const card = cardElsRef.current[i];
      if (!card) continue;

      const nextTop = tops[i + 1];
      if (nextTop === undefined) {
        card.style.transform = "scale(1)";
        continue;
      }

      const dockY = nextTop - (baseTop + (i + 1) * stepOffset);
      const rawOverlap = (scroll - (dockY - approachWindow)) / approachWindow;
      const t = Math.max(0, Math.min(1, rawOverlap));
      const scale = (1 - t * 0.045).toFixed(4);
      card.style.transform = `scale(${scale})`;
    }
  };

  // Measure section & non-sticky card anchor coordinates ONLY on mount/resize
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const measureAll = () => {
      isDesktopRef.current = window.innerWidth >= 1024;
      const baseTop = isDesktopRef.current
        ? STICKY_BASE_TOP_DESKTOP
        : STICKY_BASE_TOP_MOBILE;
      const rect = sectionEl.getBoundingClientRect();
      const startY = rect.top + window.scrollY - baseTop;
      const span = Math.max(1, sectionEl.offsetHeight - window.innerHeight * 0.68);
      boundsRef.current = { startY, span };

      anchorTopsRef.current = serviceDivisions.map((div) => {
        const anchorEl = document.getElementById(`division-card-${div.slug}`);
        if (!anchorEl) return 0;
        return anchorEl.getBoundingClientRect().top + window.scrollY;
      });

      lastFrameScrollRef.current = -1;
      applyScrollFrame.current(window.scrollY);
    };

    const onNativeScroll = () => {
      if (rafPendingRef.current !== null) return;
      rafPendingRef.current = window.requestAnimationFrame(() => {
        rafPendingRef.current = null;
        applyScrollFrame.current(window.scrollY);
      });
    };

    measureAll();
    const ro = new ResizeObserver(measureAll);
    ro.observe(sectionEl);
    ro.observe(document.body);
    window.addEventListener("resize", measureAll);
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureAll);
      window.removeEventListener("scroll", onNativeScroll);
      if (rafPendingRef.current !== null) {
        window.cancelAnimationFrame(rafPendingRef.current);
      }
    };
  }, []);

  // Sync sticky rail progress bar, active card index, and deck depth scale on Lenis scroll
  useLenis(({ scroll }) => {
    applyScrollFrame.current(scroll);
  });

  const scrollToDivision = (slug: string, idx: number) => {
    activeIndexRef.current = idx;
    setActiveIndex(idx);

    const anchorEl = document.getElementById(`division-card-${slug}`);
    if (!anchorEl) return;

    const targetTop = isDesktopRef.current
      ? STICKY_BASE_TOP_DESKTOP + idx * STICKY_STEP_DESKTOP
      : STICKY_BASE_TOP_MOBILE + idx * STICKY_STEP_MOBILE;

    // html sets scroll-padding-top: 140px; adjust cleanly per viewport & card ridge step
    const extraOffset = STICKY_BASE_TOP_DESKTOP - targetTop;

    if (lenis && !prefersReduced) {
      if (Math.abs(window.scrollY - lenis.scroll) > 8) {
        lenis.reset();
      }
      lenis.scrollTo(anchorEl, {
        offset: extraOffset,
        duration: 0.85,
        force: true,
      });
      return;
    }

    anchorEl.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="five-divisions-heading"
      className="bg-[var(--t-page-bg)] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Compact Boxed Left Sticky Index Rail (Fits cleanly inside 720p/768p laptops) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[140px] lg:self-start">
            <div className="rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-5 shadow-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Our Expertise · 5 Divisions
              </span>

              <h2
                id="five-divisions-heading"
                className="mt-2.5 font-display text-2xl font-bold leading-tight tracking-tight text-[var(--t-ink)] sm:text-3xl"
              >
                Five divisions<span className="text-[var(--t-accent)]">.</span> One
                trusted partner<span className="text-[var(--t-accent)]">.</span>
              </h2>

              <p className="mt-1.5 text-xs leading-relaxed text-[var(--t-muted)] sm:text-sm">
                Glide through every division card or pick a track below to jump
                straight in.
              </p>

              {/* Mobile & Tablet Horizontal Quick-Jump Pills */}
              <div
                role="navigation"
                aria-label="Jump to division"
                className="mt-4 flex flex-wrap gap-2 lg:hidden"
              >
                {serviceDivisions.map((div, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={div.slug}
                      type="button"
                      onClick={() => scrollToDivision(div.slug, idx)}
                      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? "border-[var(--t-accent)] bg-[var(--t-accent)] text-[var(--t-accent-fg)] shadow-xs"
                          : "border-[var(--t-border)] bg-[var(--t-surface-soft)] text-[var(--t-ink)] hover:border-[var(--t-accent)]"
                      }`}
                    >
                      <span className="font-mono font-bold">{div.number}</span>
                      <span>{div.shortTitle}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Vertical Sticky Rail + Lenis Progress Track */}
              <div className="relative mt-4 hidden pl-4 lg:block">
                <div
                  aria-hidden="true"
                  className="absolute bottom-1.5 left-0 top-1.5 w-[3px] overflow-hidden rounded-full bg-[var(--t-border)]"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-top rounded-full bg-[var(--t-accent)] will-change-transform"
                    style={{ transform: "scaleY(0.08)" }}
                  />
                </div>

                <div className="space-y-1.5" role="navigation" aria-label="Division rail">
                  {serviceDivisions.map((div, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={div.slug}
                        type="button"
                        onClick={() => scrollToDivision(div.slug, idx)}
                        aria-current={isActive ? "step" : undefined}
                        className={`group flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border px-3 py-2 text-left transition-all ${
                          isActive
                            ? "border-[var(--t-accent)] bg-[var(--t-surface-soft)] shadow-2xs"
                            : "border-transparent bg-transparent hover:border-[var(--t-border)] hover:bg-[var(--t-surface-soft)]/60"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold transition-colors ${
                              isActive
                                ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                                : "bg-[var(--t-dark-band)] text-white group-hover:bg-[var(--t-accent)] group-hover:text-[var(--t-accent-fg)]"
                            }`}
                          >
                            {div.number}
                          </span>
                          <span className="truncate font-display text-sm font-bold text-[var(--t-ink)]">
                            {div.shortTitle}
                          </span>
                          {div.isFlagship && (
                            <span className="shrink-0 rounded-full bg-[var(--t-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--t-accent-text)]">
                              Flagship
                            </span>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[11px] text-[var(--t-muted)]">
                            {div.courses.length}
                          </span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition-transform ${
                              isActive
                                ? "translate-x-0.5 text-[var(--t-accent-text)]"
                                : "text-[var(--t-muted)] opacity-45 group-hover:translate-x-0.5 group-hover:opacity-100"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[var(--t-border)] pt-3.5">
                <Link
                  href="/services"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-4 py-1.5 text-xs font-semibold text-[var(--t-accent-fg)] shadow-xs transition-colors hover:bg-[var(--t-accent-hover)] sm:text-sm"
                >
                  All 22 Programmes
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--t-ink)] transition-colors hover:border-[var(--t-accent)] sm:text-sm"
                >
                  Speak With Advisor
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Viewport-Fit Boxed Lofty Sticky Stacking Deck */}
          <div className="lg:col-span-7 lg:pb-6">
            {serviceDivisions.map((div, idx) => {
              const isActive = activeIndex === idx;
              const tone = CARD_TONE_SEQUENCE[idx % CARD_TONE_SEQUENCE.length];
              const tc = getToneClasses(tone, isActive);
              const visibleCourses = div.courses.slice(0, 4);
              const extraCourseCount = div.courses.length - visibleCourses.length;
              const isThreeTrack = visibleCourses.length === 3;

              return (
                <Fragment key={div.slug}>
                  {idx > 0 && <div aria-hidden="true" className="h-6 lg:h-7" />}
                  {/* Non-sticky natural-flow anchor sentinel for accurate up/down Lenis scrolling */}
                  <div
                    id={`division-card-${div.slug}`}
                    aria-hidden="true"
                    className="h-0 w-full"
                  />

                  <article
                    ref={(el) => {
                      cardElsRef.current[idx] = el;
                    }}
                    style={
                      {
                        "--stack-step": idx,
                        zIndex: idx + 1,
                      } as React.CSSProperties
                    }
                    className={`sticky top-[calc(118px+var(--stack-step)*7px)] flex min-h-[620px] origin-top flex-col overflow-hidden rounded-3xl border p-4 transition-colors will-change-transform sm:min-h-[520px] sm:p-5 lg:top-[calc(140px+var(--stack-step)*8px)] lg:min-h-[468px] ${tc.card}`}
                  >
                    {/* Subtle Lofty Editorial Watermark Number */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-4 right-4 select-none font-mono text-[84px] font-black leading-none tracking-tighter sm:text-[96px] ${tc.watermark}`}
                    >
                      {div.number}
                    </span>

                    <div className="relative z-10 flex flex-1 flex-col justify-between">
                      <div>
                        {/* Boxed Card Header Bar */}
                        <div
                          className={`flex items-start justify-between gap-2 border-b pb-3 ${tc.divider}`}
                        >
                          <div className="flex items-start gap-3 sm:items-center">
                            <span
                              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors ${tc.badgeNum}`}
                            >
                              {div.number}
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`font-mono text-[10px] font-bold uppercase tracking-wider ${tc.eyebrow}`}
                                >
                                  {div.badge}
                                </span>
                                {div.isFlagship && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--t-accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--t-accent-fg)]">
                                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                    Flagship UAE
                                  </span>
                                )}
                              </div>
                              <h3
                                className={`mt-0.5 font-display text-lg font-bold leading-snug sm:text-xl ${tc.heading}`}
                              >
                                {div.title}
                              </h3>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${tc.modePill}`}
                          >
                            {div.courses.length} Tracks
                          </span>
                        </div>

                        {/* Crisp Headline + Focus Summary */}
                        <p
                          className={`mt-2.5 line-clamp-2 text-xs leading-relaxed sm:line-clamp-none sm:text-[13px] ${tc.body}`}
                        >
                          <strong className={tc.heading}>{div.headline}</strong> —{" "}
                          {div.focus}
                        </p>

                        {/* Schedule Pills */}
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {div.deliveryModes.map((mode) => (
                            <span
                              key={mode}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-semibold sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[11px] ${tc.modePill}`}
                            >
                              <Clock
                                className={`h-3 w-3 ${tc.modeIcon}`}
                                aria-hidden="true"
                              />
                              {mode}
                            </span>
                          ))}
                        </div>

                        {/* Boxed Courses Frame (2-col mobile + 3-col sm+ for 3-track, 2x2 for 4-track) */}
                        <div
                          className={`mt-2.5 rounded-2xl border p-2 sm:mt-3 sm:p-2.5 ${tc.courseBoxWrap}`}
                        >
                          <div
                            className={`grid gap-1.5 sm:gap-2 ${
                              isThreeTrack
                                ? "grid-cols-2 sm:grid-cols-3"
                                : "grid-cols-2"
                            }`}
                          >
                            {visibleCourses.map((course, courseIdx) => (
                              <div
                                key={course.id}
                                className={`rounded-xl border p-2 transition-colors sm:p-2.5 ${tc.courseTile} ${
                                  isThreeTrack && courseIdx === 2
                                    ? "col-span-2 sm:col-span-1"
                                    : ""
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-1">
                                  <span
                                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${tc.courseTrack}`}
                                  >
                                    {course.track}
                                  </span>
                                  <span
                                    className={`font-mono text-[10px] font-medium ${tc.courseDuration}`}
                                  >
                                    {course.duration}
                                  </span>
                                </div>
                                <h4
                                  className={`mt-1.5 font-display text-xs font-bold leading-snug ${tc.courseTitle}`}
                                >
                                  {course.title}
                                </h4>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Outcomes + Action Footer Strip */}
                      <div className={`mt-3 border-t pt-2.5 ${tc.divider}`}>
                        <ul className="grid gap-1.5 sm:grid-cols-2">
                          {div.outcomes.slice(0, 2).map((outcome, outcomeIdx) => (
                            <li
                              key={outcome}
                              className={`items-start gap-1.5 text-xs leading-snug ${
                                outcomeIdx > 0 ? "hidden sm:flex" : "flex"
                              } ${tc.outcomeText}`}
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${tc.outcomeIcon}`}
                                aria-hidden="true"
                              />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
                          <div className="flex flex-wrap gap-2">
                            <Link
                              href={`/services/${div.slug}`}
                              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${tc.primaryBtn}`}
                            >
                              Explore {div.shortTitle}
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                            <Link
                              href={`/contact?division=${encodeURIComponent(
                                div.title
                              )}#enquiry-form`}
                              className={`inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${tc.secondaryBtn}`}
                            >
                              Enquire Now
                            </Link>
                          </div>

                          {extraCourseCount > 0 && (
                            <Link
                              href={`/services/${div.slug}`}
                              className={`hidden items-center gap-1.5 font-mono text-[11px] font-semibold hover:underline sm:inline-flex ${tc.extraLink}`}
                            >
                              <Layers className="h-3.5 w-3.5" aria-hidden="true" />+
                              {extraCourseCount} more tracks
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
