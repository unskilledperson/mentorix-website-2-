"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { HeroKineticHeadline } from "@/components/HeroKineticHeadline";
import { siteConfig } from "@/data/site";

const SCROLL_CHAPTERS = [
  {
    code: "01",
    label: "Al Karama · Cohort Study",
    title: "Professionals & Students Collaborating Live",
  },
  {
    code: "02",
    label: "Hands-On AI & BI Labs",
    title: "Generative AI, Power BI, Python & Logistics",
  },
  {
    code: "03",
    label: "Global Pathways",
    title: "NRI Admissions, Study Abroad & Attestation",
  },
];

export function ScrollVideoHero() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  const runwayRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const copyLayerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const boundsRef = useRef<{ startY: number; span: number }>({
    startY: 0,
    span: 1,
  });
  const lastProgressRef = useRef<number>(-1);
  const activeChapterRef = useRef<number>(0);
  const rafPendingRef = useRef<number | null>(null);

  const applyScrollProgress = useRef<(scrollY: number) => void>(() => {});
  applyScrollProgress.current = (scrollY: number) => {
    const { startY, span } = boundsRef.current;
    const raw = (scrollY - startY) / span;
    const p = prefersReduced ? 0 : Math.max(0, Math.min(1, raw));

    if (Math.abs(p - lastProgressRef.current) < 0.002) return;
    lastProgressRef.current = p;

    // 1. Subtle GPU dolly-zoom on the full-screen study video as user scrolls
    if (videoWrapRef.current) {
      const scale = (1 + p * 0.08).toFixed(4);
      const yShift = (p * -14).toFixed(2);
      videoWrapRef.current.style.transform = `translate3d(0, ${yShift}px, 0) scale(${scale})`;
    }

    // 2. Ease scrim darkness down from readable 1 -> subtle 0.25 so video shines mid-scroll
    if (scrimRef.current) {
      const scrimOpacity = Math.max(0.28, 1 - p * 0.72).toFixed(3);
      scrimRef.current.style.opacity = scrimOpacity;
    }

    // 3. Glide hero headline/CTA copy gently upward & fade completely so no clipped ghost text lingers
    if (copyLayerRef.current) {
      const liftY = (p * -18).toFixed(2);
      const copyOpacity = Math.max(0, 1 - p * 2.4);
      copyLayerRef.current.style.transform = `translate3d(0, ${liftY}px, 0)`;
      copyLayerRef.current.style.opacity = copyOpacity.toFixed(3);
      copyLayerRef.current.style.pointerEvents = p > 0.45 ? "none" : "auto";
    }

    // 4. Bottom progress bar hairline driven purely via scaleX
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(
        0.04,
        p
      ).toFixed(3)})`;
    }

    // 5. Fade scroll prompt hint after initial scroll movement
    if (scrollHintRef.current) {
      const hintOpacity = Math.max(0, 1 - p * 4).toFixed(3);
      scrollHintRef.current.style.opacity = hintOpacity;
    }

    // 6. Advance active bottom study chapter pill smoothly without per-frame React re-renders
    const nextChapter = p < 0.36 ? 0 : p < 0.72 ? 1 : 2;
    if (nextChapter !== activeChapterRef.current) {
      activeChapterRef.current = nextChapter;
      setActiveChapter(nextChapter);
    }
  };

  // Measure runway geometry strictly in ResizeObserver — zero layout reads inside scroll frames
  useEffect(() => {
    const el = runwayRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const headerEl = document.querySelector("header");
      const headerOffset =
        headerEl?.offsetHeight || (window.innerWidth >= 1024 ? 136 : 118);
      const startY = rect.top + window.scrollY - headerOffset;
      const stickyViewportHeight = window.innerHeight - headerOffset;
      const span = Math.max(1, el.offsetHeight - stickyViewportHeight);
      boundsRef.current = { startY, span };
      lastProgressRef.current = -1;
      applyScrollProgress.current(window.scrollY);
    };

    const onNativeScroll = () => {
      if (rafPendingRef.current !== null) return;
      rafPendingRef.current = window.requestAnimationFrame(() => {
        rafPendingRef.current = null;
        applyScrollProgress.current(window.scrollY);
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onNativeScroll);
      if (rafPendingRef.current !== null) {
        window.cancelAnimationFrame(rafPendingRef.current);
      }
    };
  }, [prefersReduced]);

  // Lenis frame sync
  useLenis(({ scroll }) => {
    applyScrollProgress.current(scroll);
  });

  // Toggle video playback cleanly
  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const scrollPastHero = () => {
    const { startY, span } = boundsRef.current;
    const targetY = startY + span + 120;
    if (lenis && !prefersReduced) {
      lenis.scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <section
      ref={runwayRef}
      aria-label="Mentorix Institute Dubai Study Showcase"
      className="relative h-[126svh] bg-[var(--t-dark-band-deep)] text-white overflow-x-clip sm:h-[140svh] lg:h-[168svh]"
    >
      {/* Full-Viewport Sticky Stage pinned below Dark Header */}
      <div className="sticky top-[118px] flex h-[calc(100svh-118px)] w-full flex-col justify-between overflow-hidden border-b border-white/15 lg:top-[136px] lg:h-[calc(100svh-136px)]">
        {/* Full-Size Background Animated Video of Learners Studying at Mentorix */}
        <div
          ref={videoWrapRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <video
            ref={videoRef}
            autoPlay={!prefersReduced}
            loop
            muted
            playsInline
            preload="none"
            poster="/images/heroes/hero-video-poster.webp"
            aria-label="Professionals and students studying together in Mentorix Institute Dubai"
            className="h-full w-full object-cover object-center"
          >
            <source src="/videos/mentorix-study-hero.webm" type="video/webm" />
          </video>
        </div>

        {/* Faint Architectural Blueprint Grid Over Video Edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Scroll-Reactive Scrim (inherits theme dark band & clears dynamically on scroll) */}
        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-opacity"
          style={{
            background:
              "linear-gradient(105deg, color-mix(in srgb, var(--t-dark-band-deep) 88%, transparent) 0%, color-mix(in srgb, var(--t-dark-band-deep) 58%, transparent) 44%, color-mix(in srgb, var(--t-dark-band-deep) 14%, transparent) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              "linear-gradient(to top, var(--t-dark-band-deep), color-mix(in srgb, var(--t-dark-band-deep) 55%, transparent), transparent)",
          }}
        />

        {/* Main Hero Content Layer (Glides upward smoothly on Lenis scroll) */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-4 sm:px-6 sm:py-6">
          <div
            ref={copyLayerRef}
            className="max-w-2xl will-change-[transform,opacity]"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[var(--t-dark-band)]/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)] backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
              Al Karama, Dubai · UAE Professionals &amp; Families
            </div>

            <div className="mt-3 sm:mt-5">
              <HeroKineticHeadline onDark />
            </div>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--t-dark-band-muted)] sm:mt-4 sm:text-base lg:text-lg">
              Inside Mentorix Institute, UAE professionals build hands-on mastery in
              trending AI, logistics &amp; analytics — while families navigate NRI
              admissions to India, online degrees, study abroad, and MOFA attestation.
            </p>

            <div className="mt-4 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-3">
              <Link
                href="/services/professional-corporate-ai"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--t-accent)] px-6 py-2.5 text-sm font-bold text-[var(--t-accent-fg)] shadow-lg transition-colors hover:bg-[var(--t-accent-hover)]"
              >
                Explore Trending AI Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact#enquiry-form"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/30 bg-[var(--t-dark-band)]/80 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[var(--t-dark-band-accent)] hover:bg-[var(--t-dark-band-elevated)]"
              >
                <CalendarCheck className="h-4 w-4 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                Book Free Consultation
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-semibold text-[var(--t-dark-band-eyebrow)] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                Evening &amp; Weekend UAE Cohorts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                In-Centre &amp; Hybrid Online
              </span>
            </div>
          </div>
        </div>

        {/* Minimal Mobile Video Playback Control (No Chapter/Division Strip Below Video on Mobile) */}
        <div className="relative z-10 flex items-center justify-start px-4 pb-3 lg:hidden">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause study reel video" : "Play study reel video"}
            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[var(--t-dark-band-deep)]/75 px-3 py-1 font-mono text-[11px] font-medium text-[var(--t-dark-band-muted)] backdrop-blur-md transition-colors hover:border-[var(--t-dark-band-accent)] hover:text-white"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                <span>Pause Video</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                <span>Play Video</span>
              </>
            )}
          </button>
        </div>

        {/* Desktop-Only Bottom Architectural Chapters, Stats & Lenis Video Progress Strip */}
        <div className="relative z-10 hidden border-t border-white/15 bg-[var(--t-dark-band-deep)]/85 backdrop-blur-md lg:block">
          {/* Thin animated scroll progress bar */}
          <div
            aria-hidden="true"
            className="h-[2px] w-full overflow-hidden bg-white/10"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[var(--t-accent)] will-change-transform"
              style={{ transform: "scaleX(0.04)" }}
            />
          </div>

          <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-4 py-2 pr-[76px] sm:gap-3 sm:px-6 sm:py-2.5 sm:pr-48">
            {/* Scroll Chapters Indicator */}
            <div className="hidden items-center gap-4 lg:flex">
              {SCROLL_CHAPTERS.map((ch, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <div
                    key={ch.code}
                    className={`flex items-center gap-2 transition-opacity ${
                      isActive ? "opacity-100" : "opacity-45"
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded font-mono text-[10px] font-bold ${
                        isActive
                          ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                          : "border border-white/25 bg-white/10 text-[var(--t-dark-band-eyebrow)]"
                      }`}
                    >
                      {ch.code}
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--t-dark-band-accent)]">
                        {ch.label}
                      </p>
                      <p className="text-xs font-semibold text-white">{ch.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Controls: Video Pause/Play + Explore Scroll */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause study reel video" : "Play study reel video"}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--t-dark-band-muted)] transition-colors hover:border-[var(--t-dark-band-accent)] hover:text-white sm:min-h-[38px] sm:px-3 sm:py-1.5"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3 w-3 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                    <span className="hidden sm:inline">Live Study Reel</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                    <span className="hidden sm:inline">Paused</span>
                  </>
                )}
              </button>

              <div ref={scrollHintRef} className="will-change-opacity">
                <button
                  type="button"
                  onClick={scrollPastHero}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border border-white/25 bg-[var(--t-dark-band-elevated)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--t-dark-band-eyebrow)] transition-colors hover:border-[var(--t-dark-band-accent)] hover:text-white sm:min-h-[38px] sm:gap-1.5 sm:px-3.5 sm:py-1.5"
                >
                  <span>Scroll</span>
                  <ArrowDown className="h-3 w-3 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Slim Desktop Stats Bar */}
          <dl className="hidden border-t border-white/10 bg-[var(--t-dark-band-deep)]/95 lg:block">
            <div className="mx-auto grid max-w-7xl grid-cols-4 gap-x-6 px-6 py-2 pr-52">
              {siteConfig.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex min-w-0 items-center gap-2.5"
                >
                  <dd className="shrink-0 whitespace-nowrap font-display text-base font-bold text-white">
                    {stat.value}
                  </dd>
                  <dt className="font-mono text-[10px] leading-tight uppercase tracking-wider text-[var(--t-dark-band-eyebrow)]">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
