"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Globe2,
  BookOpen,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { serviceDivisions, type ServiceDivision } from "@/data/services";

const divisionIcons: Record<string, typeof Sparkles> = {
  "professional-corporate-ai": Sparkles,
  "nri-online-admissions": GraduationCap,
  "study-abroad-languages": Globe2,
  "school-tuition": BookOpen,
  "attestation-equivalency": ShieldCheck,
};

export function InteractivePathway() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const active: ServiceDivision = serviceDivisions[activeIndex];
  const ActiveIcon = divisionIcons[active.slug] ?? Sparkles;

  return (
    <section
      aria-labelledby="pathway-heading"
      className="relative overflow-hidden bg-[#F4F8FC] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#B6DDFA]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#69BAF7]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE8F5] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0C66A8]">
              Interactive 5-Stage Pathway
            </span>
            <h2
              id="pathway-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#20354E] sm:text-4xl"
            >
              Explore Every Mentorix Division in Priority Order
            </h2>
            <p className="mt-3 text-base text-[#4A5D73]">
              Start with our flagship UAE Corporate &amp; Trending AI courses or switch stages
              to explore NRI admissions to India, online degrees, study abroad, tuition, and
              MOFA attestation.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#DCE8F5] bg-white px-4 py-2.5 text-sm font-semibold text-[#20354E] shadow-sm transition-colors hover:border-[#69BAF7] hover:text-[#0C66A8]"
          >
            View All Programmes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Stepped Pathway Tabs */}
        <div
          role="tablist"
          aria-label="Mentorix 5 Core Divisions"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {serviceDivisions.map((division, idx) => {
            const Icon = divisionIcons[division.slug] ?? Sparkles;
            const selected = idx === activeIndex;

            return (
              <button
                key={division.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`pathway-panel-${division.slug}`}
                id={`pathway-tab-${division.slug}`}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex min-h-[76px] cursor-pointer flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all ${
                  selected
                    ? "border-[#20354E] bg-[#20354E] text-white shadow-md"
                    : "border-[#DCE8F5] bg-white/85 text-[#20354E] backdrop-blur-sm hover:border-[#69BAF7] hover:bg-white"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      selected
                        ? "bg-[#69BAF7] text-[#20354E]"
                        : "bg-[#F4F8FC] text-[#0C66A8]"
                    }`}
                  >
                    {division.number}
                    {division.isFlagship ? " · Flagship" : ""}
                  </span>
                  <Icon
                    className={`h-4 w-4 ${
                      selected ? "text-[#B6DDFA]" : "text-[#0C66A8]"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-2.5 font-display text-sm font-semibold leading-snug">
                  {division.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Panel */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              id={`pathway-panel-${active.slug}`}
              role="tabpanel"
              aria-labelledby={`pathway-tab-${active.slug}`}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="rounded-3xl border border-[#DCE8F5] bg-white p-6 shadow-sm sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left description & outcomes */}
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#B6DDFA]/50 text-[#20354E]">
                      <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#F4F8FC] px-3 py-1 text-xs font-semibold text-[#0C66A8] ring-1 ring-[#DCE8F5]">
                      Division {active.number} · {active.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#20354E] sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-[#0C66A8]">
                    {active.headline}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#4A5D73]">
                    {active.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {active.deliveryModes.map((mode) => (
                      <span
                        key={mode}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE8F5] bg-[#F4F8FC] px-3 py-1.5 text-xs font-semibold text-[#20354E]"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#0C66A8]" aria-hidden="true" />
                        {mode}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-[#DCE8F5] pt-5">
                    {active.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#20354E]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0C66A8]"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={`/services/${active.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#20354E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C66A8]"
                    >
                      Explore {active.shortTitle} Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contact?division=${encodeURIComponent(active.title)}#enquiry-form`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DCE8F5] bg-[#F4F8FC] px-5 py-2.5 text-sm font-semibold text-[#20354E] transition-colors hover:border-[#69BAF7]"
                    >
                      Enquire About This Track
                    </Link>
                  </div>
                </div>

                {/* Right course cards preview */}
                <div className="lg:col-span-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#4A5D73]">
                      Featured Programmes ({active.courses.length})
                    </span>
                    <Link
                      href={`/services/${active.slug}`}
                      className="text-xs font-semibold text-[#0C66A8] hover:underline"
                    >
                      Full curriculum →
                    </Link>
                  </div>
                  <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                    {active.courses.slice(0, 3).map((course) => (
                      <div
                        key={course.id}
                        className="rounded-2xl border border-[#DCE8F5] bg-[#F4F8FC]/75 p-4 transition-colors hover:border-[#69BAF7] hover:bg-white"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-md bg-[#B6DDFA]/50 px-2 py-0.5 text-xs font-semibold text-[#20354E]">
                            {course.track}
                          </span>
                          <span className="text-xs font-medium text-[#4A5D73]">
                            {course.duration}
                          </span>
                        </div>
                        <h4 className="mt-2 font-display text-base font-semibold text-[#20354E]">
                          {course.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#4A5D73]">{course.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
