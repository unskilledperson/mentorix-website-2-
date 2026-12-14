"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, CheckCircle2, Clock } from "lucide-react";
import { serviceDivisions } from "@/data/services";

export function ServicesAnimatedList() {
  const [openSlug, setOpenSlug] = useState<string | null>(serviceDivisions[0].slug);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y divide-[var(--t-border)] rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] shadow-xs">
      {serviceDivisions.map((div) => {
        const isOpen = openSlug === div.slug;
        const panelId = `svc-dropdown-${div.slug}`;
        const triggerId = `svc-trigger-${div.slug}`;

        return (
          <div key={div.slug} className="transition-colors">
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenSlug(isOpen ? null : div.slug)}
              className={`group flex w-full cursor-pointer flex-col gap-3 px-5 py-5 text-left transition-colors sm:px-8 sm:py-6 md:flex-row md:items-center md:justify-between ${
                isOpen ? "bg-[var(--t-surface-soft)]" : "hover:bg-[var(--t-surface-soft)]/75"
              }`}
            >
              <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                <span
                  className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold transition-colors ${
                    isOpen
                      ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                      : "bg-[var(--t-dark-band)] text-white"
                  }`}
                >
                  {div.number}
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-[var(--t-ink)] sm:text-xl lg:text-2xl">
                      {div.title}
                    </h3>
                    {div.isFlagship && (
                      <span className="rounded-full bg-[var(--t-accent)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--t-accent-fg)]">
                        Flagship UAE
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[var(--t-muted)]">{div.focus}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pl-14 md:pl-0">
                <div className="hidden flex-wrap justify-end gap-1.5 xl:flex">
                  {div.courses.slice(0, 3).map((c) => (
                    <span
                      key={c.id}
                      className="rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-2.5 py-1 text-xs font-medium text-[var(--t-ink)]"
                    >
                      {c.track}
                    </span>
                  ))}
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--t-border)] bg-[var(--t-card)] text-[var(--t-accent-text)] transition-colors">
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[var(--t-border)] bg-[var(--t-surface-soft)] px-5 pb-7 pt-5 sm:px-8">
                    <div className="grid gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <p className="text-sm leading-relaxed text-[var(--t-muted)] sm:text-base">
                          {div.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {div.deliveryModes.map((mode) => (
                            <span
                              key={mode}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-card)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]"
                            >
                              <Clock
                                className="h-3.5 w-3.5 text-[var(--t-accent-text)]"
                                aria-hidden="true"
                              />
                              {mode}
                            </span>
                          ))}
                        </div>

                        <ul className="mt-4 space-y-2">
                          {div.outcomes.map((o) => (
                            <li
                              key={o}
                              className="flex items-start gap-2 text-sm text-[var(--t-ink)]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent-text)]"
                                aria-hidden="true"
                              />
                              <span>{o}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap gap-3">
                          <Link
                            href={`/services/${div.slug}`}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--t-dark-band)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--t-accent)] hover:text-[var(--t-accent-fg)]"
                          >
                            Full {div.shortTitle} Page
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          <Link
                            href={`/contact?division=${encodeURIComponent(
                              div.title
                            )}#enquiry-form`}
                            className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-5 py-2.5 text-sm font-semibold text-[var(--t-ink)] hover:border-[var(--t-accent)]"
                          >
                            Enquire Now
                          </Link>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                        {div.courses.slice(0, 6).map((course) => (
                          <div
                            key={course.id}
                            className="rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-4"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-md bg-[var(--t-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--t-ink)]">
                                {course.track}
                              </span>
                              <span className="text-[11px] font-medium text-[var(--t-muted)]">
                                {course.duration}
                              </span>
                            </div>
                            <h4 className="mt-2 font-display text-sm font-bold text-[var(--t-ink)]">
                              {course.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--t-muted)]">
                              {course.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
