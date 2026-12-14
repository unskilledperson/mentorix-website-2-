"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, Clock, Users } from "lucide-react";
import { getAllCoursesWithDivision, serviceDivisions } from "@/data/services";

export function CoursesFilterExplorer() {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [query, setQuery] = useState("");
  const allCourses = useMemo(() => getAllCoursesWithDivision(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCourses.filter((item) => {
      const matchesDivision =
        selectedSlug === "all" || item.divisionSlug === selectedSlug;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.track.toLowerCase().includes(q) ||
        item.audience.toLowerCase().includes(q);
      return matchesDivision && matchesQuery;
    });
  }, [allCourses, selectedSlug, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter programmes by division"
        >
          <button
            type="button"
            onClick={() => setSelectedSlug("all")}
            className={`min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              selectedSlug === "all"
                ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                : "border border-[var(--t-border)] bg-[var(--t-surface-soft)] text-[var(--t-ink)] hover:border-[var(--t-accent)]"
            }`}
          >
            All ({allCourses.length})
          </button>
          {serviceDivisions.map((div) => (
            <button
              key={div.slug}
              type="button"
              onClick={() => setSelectedSlug(div.slug)}
              className={`min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                selectedSlug === div.slug
                  ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                  : "border border-[var(--t-border)] bg-[var(--t-surface-soft)] text-[var(--t-ink)] hover:border-[var(--t-accent)]"
              }`}
            >
              {div.number} · {div.shortTitle}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="course-search" className="sr-only">
            Search courses or services
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--t-muted)]"
            aria-hidden="true"
          />
          <input
            id="course-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI, Power BI, AWS, NRI..."
            className="min-h-[44px] w-full rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] pl-10 pr-4 text-sm text-[var(--t-ink)] placeholder:text-[var(--t-muted)]/75 focus:border-[var(--t-accent)] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-10 text-center">
          <p className="font-display text-lg font-semibold text-[var(--t-ink)]">
            No matching programmes found
          </p>
          <p className="mt-1 text-sm text-[var(--t-muted)]">
            Try clearing your search keyword or switching to &ldquo;All&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSlug("all");
              setQuery("");
            }}
            className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <article
              key={course.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--t-accent)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--t-surface)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]">
                    {course.divisionNumber} · {course.track}
                  </span>
                  <span className="text-xs font-medium text-[var(--t-accent-text)]">
                    {course.format}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[var(--t-ink)]">
                  {course.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--t-muted)]">
                  {course.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[var(--t-border)] pt-3.5 text-xs text-[var(--t-ink)]">
                  {course.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--t-accent)]"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--t-border)] pt-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--t-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
                    {course.audience}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <Link
                    href={`/services/${course.divisionSlug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--t-accent-text)] hover:underline"
                  >
                    Division details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?division=${encodeURIComponent(
                      course.divisionTitle
                    )}&programme=${encodeURIComponent(course.title)}#enquiry-form`}
                    className="inline-flex min-h-[38px] items-center rounded-full bg-[var(--t-surface-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--t-ink)] ring-1 ring-[var(--t-border)] transition-colors hover:bg-[var(--t-accent)] hover:text-[var(--t-accent-fg)]"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
