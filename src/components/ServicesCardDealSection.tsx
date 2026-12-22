"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { CardDeal, type DealCard } from "@/components/ui/card-deal";

interface DivisionDeckItem {
  number: string;
  tag: string;
  title: string;
  summary: string;
  image: string;
  href: string;
}

const DECK_DIVISIONS: DivisionDeckItem[] = [
  {
    number: "01",
    tag: "Flagship · UAE Career Focus",
    title: "Trending Professional & Corporate Courses",
    summary:
      "Generative AI, Power BI, Python ML, Cybersecurity, AWS/Azure, MERN & UAE VAT in evening/weekend cohorts.",
    image: "/images/deck/div-1.webp",
    href: "/services/professional-corporate-ai",
  },
  {
    number: "02",
    tag: "Operations & Trade",
    title: "Logistics & Supply Chain Training",
    summary:
      "Warehouse & inventory management, freight forwarding, Incoterms & supply chain planning built for the UAE hub.",
    image: "/images/deck/div-2.webp",
    href: "/services/professional-corporate-ai",
  },
  {
    number: "03",
    tag: "India & Global Online",
    title: "University Admissions & Distance Education",
    summary:
      "NRI / CIWG quota admissions to top Indian institutions & flexible accredited online Bachelor's and Master's degrees.",
    image: "/images/deck/div-3.webp",
    href: "/services/nri-online-admissions",
  },
  {
    number: "04",
    tag: "Exam Prep & Visas",
    title: "Language Training & Study Abroad",
    summary:
      "UK, USA, Canada, Australia & Europe university admissions plus IELTS, TOEFL, PTE, OET, Arabic, French & German.",
    image: "/images/deck/div-4.webp",
    href: "/services/study-abroad-languages",
  },
  {
    number: "05",
    tag: "Grades 7–12 · All Boards",
    title: "School Tuition Support (Grades 7–12)",
    summary:
      "Personalised 1-on-1 & small-group coaching in Maths, Sciences & English for British (IGCSE/A-Level), IB & CBSE.",
    image: "/images/deck/div-5.webp",
    href: "/services/school-tuition",
  },
  {
    number: "06",
    tag: "MOFA & UAE MOE",
    title: "Attestation & Equivalency",
    summary:
      "End-to-end certificate verification, embassy legalisation, MOFA attestation & UAE MOE degree equivalency filing.",
    image: "/images/deck/div-6.webp",
    href: "/services/attestation-equivalency",
  },
];

const CARDS: DealCard[] = DECK_DIVISIONS.map((item) => ({
  label: `${item.number} ${item.title} — ${item.summary}`,
  href: item.href,
  content: (
    <div className="flex h-full w-full flex-col overflow-hidden border border-white/15 bg-[var(--deal-bg,var(--t-card))] text-[var(--deal-ink,var(--t-ink))] [container-type:size]">
      {/* Photographic Header Slice (42% height so card body + Explore Pathway breathe cleanly) */}
      <div className="relative h-[42%] w-full shrink-0 overflow-hidden bg-[var(--t-dark-band)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10"
        />
        <div className="absolute inset-x-[4.5cqw] top-[3.6cqw] flex items-center justify-between gap-2">
          <span className="inline-flex h-[7cqw] min-h-[22px] items-center rounded-full bg-[var(--t-dark-band)]/95 px-[2.8cqw] font-mono text-[clamp(10px,3cqw,12px)] font-bold text-white ring-1 ring-white/20">
            {item.number}
          </span>
          <span className="inline-flex items-center rounded-full bg-black/75 px-[2.8cqw] py-[1cqw] text-[clamp(9px,2.7cqw,11px)] font-semibold text-white ring-1 ring-white/15">
            {item.tag}
          </span>
        </div>
      </div>

      {/* Card Body (58% height with generous bottom pad & crisp Explore Pathway CTA row) */}
      <div className="flex min-h-0 flex-1 flex-col justify-between px-[5cqw] pb-[4.5cqw] pt-[3.8cqw]">
        <div className="min-h-0">
          <h3 className="font-display text-[clamp(13px,4.5cqw,18.5px)] font-bold leading-[1.16] tracking-tight">
            {item.title}
          </h3>
          <p className="mt-[1.8cqw] line-clamp-2 text-[clamp(10.5px,3.2cqw,13px)] leading-[1.35] text-[var(--deal-mute,var(--t-muted))]">
            {item.summary}
          </p>
        </div>

        <div className="mt-[2.4cqw] flex shrink-0 items-center justify-between border-t border-current/15 pt-[2.8cqw]">
          <span className="text-[clamp(11px,3.5cqw,13.5px)] font-bold tracking-tight">
            Explore Pathway
          </span>
          <span className="inline-flex h-[6.8cqw] w-[6.8cqw] min-h-[24px] min-w-[24px] items-center justify-center rounded-full bg-current/10 transition-transform duration-200 group-hover:translate-x-1">
            <ArrowRight
              aria-hidden="true"
              className="h-[3.6cqw] w-[3.6cqw] min-h-[13px] min-w-[13px]"
            />
          </span>
        </div>
      </div>
    </div>
  ),
}));

export function ServicesCardDealSection() {
  const wrapRef = useRef<HTMLDivElement>(null);

  // Decode the 6 compact WebP thumbnails only when user scrolls within 700px of the deck,
  // keeping initial above-the-fold load fast on slow mobile networks.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        DECK_DIVISIONS.forEach((item) => {
          const img = new window.Image();
          img.decoding = "async";
          img.src = item.image;
        });
        observer.disconnect();
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      id="core-services-deck"
      aria-label="Six Core Mentorix Programmes & Pathways"
    >
      <CardDeal
        cards={CARDS}
        columns={3}
        aspect={0.82}
        radius={22}
        length={2.75}
        tint="var(--t-accent)"
        tintInk="var(--t-accent-fg)"
        curl={95}
        headroom={0.2}
        footroom={0.05}
        className="bg-[var(--t-dark-band-deep)] text-white"
      >
        {/* Theme-Adaptive Deep Backdrop & Radial Light Bloom */}
        <div className="absolute inset-0 bg-[var(--t-dark-band-deep)]" />
        <div
          className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-[108svh]"
          style={{
            opacity: "calc(0.12 + var(--form) * 0.88)",
            translate: "0 calc((1 - var(--form)) * 16svh)",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 62% at 50% 100%, color-mix(in srgb, var(--t-dark-band-eyebrow) 55%, white) 0%, var(--t-accent) 26%, var(--t-dark-band) 58%, var(--t-dark-band-deep) 88%, transparent 100%)",
            }}
          />
        </div>

        {/* Smooth Bottom Fade Seamless Into Following Light Section (--t-card) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[20svh]"
          style={{
            opacity: "clamp(0, (var(--form) - 0.65) * 2.8, 1)",
            background:
              "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--t-card) 45%, transparent) 55%, var(--t-card) 100%)",
          }}
        />

        {/* Top Scroll Progress & Intro Prompt (clears as first card lifts in) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pt-[110px] text-center">
          <div
            className="max-w-3xl"
            style={{
              opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
              translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -45svh)",
              filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 40px))",
            }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)] backdrop-blur-md">
              <Sparkles
                className="h-3.5 w-3.5 text-[var(--t-dark-band-accent)]"
                aria-hidden="true"
              />
              Academic &amp; Career Pathways · Dubai, UAE
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Six Pathways.{" "}
              <span className="text-[var(--t-dark-band-eyebrow)]">
                Built Around Your Goals.
              </span>
            </h2>
            <p className="mt-4 text-sm text-[var(--t-dark-band-muted)] sm:text-base">
              Scroll to deal all six Specialist Divisions — from Trending AI &amp;
              Logistics to Admissions, School Tuition &amp; UAE Attestation.
            </p>
          </div>
        </div>
      </CardDeal>
    </div>
  );
}
