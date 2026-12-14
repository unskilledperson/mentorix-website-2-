"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Film, Pause, Play } from "lucide-react";

interface HeroSlide {
  id: string;
  label: string;
  caption: string;
  type: "image" | "video";
  src: string;
  poster?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "ai-exec",
    label: "Trending AI",
    caption: "Generative AI & Executive Workshops · Dubai",
    type: "image",
    src: "/images/heroes/home-1-ai-exec.jpg",
  },
  {
    id: "logistics",
    label: "Logistics",
    caption: "Logistics, Freight & Supply Chain Operations",
    type: "image",
    src: "/images/heroes/home-2-logistics.jpg",
  },
  {
    id: "corporate-bi",
    label: "Corporate BI",
    caption: "Power BI, Python ML & Corporate Analytics",
    type: "image",
    src: "/images/heroes/home-3-corporate-bi.jpg",
  },
  {
    id: "nri-global",
    label: "NRI & Global",
    caption: "NRI Admissions to India & Online Universities",
    type: "image",
    src: "/images/heroes/home-4-nri-global.jpg",
  },
  {
    id: "dubai-hub",
    label: "Dubai Campus",
    caption: "Al Karama Executive Learning Hub, Dubai",
    type: "image",
    src: "/images/heroes/home-5-dubai-hub.jpg",
  },
  {
    id: "pathway-video",
    label: "Motion Reel",
    caption: "Live 5-Division Mentorix Pathway Reel",
    type: "video",
    src: "/videos/mentorix-hero.webm",
    poster: "/videos/mentorix-hero-poster.png",
  },
];

export function HomeHeroMedia() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const prefersReduced = useReducedMotion();
  const active = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (prefersReduced || !autoCycle) return;
    // Give the video slide a bit more screen time before cycling
    const delay = active.type === "video" ? 7200 : 4200;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [activeIndex, active.type, autoCycle, prefersReduced]);

  return (
    <div className="space-y-3">
      {/* Main Unblurred 16:9 Hero Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--t-border)] bg-[var(--t-dark-band)] shadow-xl">
        <div className="relative aspect-video w-full overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {active.type === "video" ? (
              <motion.div
                key={active.id}
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster={active.poster}
                  aria-label="Mentorix Institute pathway showcase video"
                  className="block h-full w-full object-cover"
                >
                  <source src={active.src} type="video/webm" />
                </video>
              </motion.div>
            ) : (
              <motion.img
                key={active.id}
                src={active.src}
                alt={active.caption}
                initial={prefersReduced ? false : { opacity: 0.2, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-0 block h-full w-full object-cover"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Crisp solid bottom caption bar (NO blur over media) */}
        <div className="flex items-center justify-between gap-3 border-t border-white/15 bg-[#0F1E3C] px-4 py-2.5 text-xs text-white">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#E8544A]"
            />
            <span className="truncate font-semibold">{active.caption}</span>
          </div>
          <button
            type="button"
            onClick={() => setAutoCycle((prev) => !prev)}
            aria-label={autoCycle ? "Pause hero showcase" : "Play hero showcase"}
            className="inline-flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#B8D5E6] transition-colors hover:bg-white/20 hover:text-white"
          >
            {autoCycle ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Auto</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Paused</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 5 High-Res Hero Pictures + Motion Reel Thumbnail Selector */}
      <div
        role="tablist"
        aria-label="Hero media selector"
        className="grid grid-cols-3 gap-2 sm:grid-cols-6"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveIndex(idx);
              }}
              className={`group relative overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? "border-[var(--t-accent)] ring-2 ring-[var(--t-accent)]"
                  : "border-[var(--t-border)] opacity-85 hover:opacity-100"
              }`}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#0F1E3C]">
                <img
                  src={slide.type === "video" ? slide.poster || "" : slide.src}
                  alt={slide.label}
                  className="h-full w-full object-cover"
                />
                {slide.type === "video" && (
                  <span className="absolute right-1 top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#E8544A] text-white">
                    <Film className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                )}
              </div>
              <span className="block truncate bg-[var(--t-card)] px-1.5 py-1 text-[10px] font-bold text-[var(--t-ink)]">
                {slide.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
