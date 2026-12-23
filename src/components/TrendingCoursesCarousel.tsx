"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, Sparkles } from "lucide-react";
import {
  CalendlyCarousel,
  type CarouselItem,
} from "@/components/ui/connected-carousel";
import { TextShimmerWave } from "@/components/core/text-shimmer-wave";
import { getTrendingCarouselCourses } from "@/data/services";

export function TrendingCoursesCarousel() {
  const [pauseOnHover, setPauseOnHover] = useState(true);
  const courses = useMemo(() => getTrendingCarouselCourses(), []);

  const carouselItems: CarouselItem[] = useMemo(
    () =>
      courses.map((course, idx) => {
        const imgPath =
          course.image || `/images/courses/course-${idx + 1}.jpg`;
        return {
          id: course.id,
          stat: course.title,
          quote: course.summary,
          author: `${course.track} · ${course.format}`,
          role: `${course.duration} · ${course.audience}`,
          defaultImage: imgPath,
          selectedImage: imgPath,
          alt: `${course.title} — Mentorix Institute Dubai`,
          ctaHref: `/contact?division=${encodeURIComponent(
            course.divisionTitle
          )}&programme=${encodeURIComponent(course.title)}#enquiry-form`,
          ctaLabel: "Enquire for This Course",
        };
      }),
    [courses]
  );

  return (
    <section
      aria-labelledby="trending-courses-heading"
      className="relative overflow-hidden bg-[var(--t-dark-band)] py-16 text-[var(--t-dark-band-fg)] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[var(--t-dark-band-eyebrow)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
              Flagship Focus · 10 Career Courses in UAE
            </span>
            <h2
              id="trending-courses-heading"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              <TextShimmerWave
                as="span"
                className="[--base-color:var(--t-dark-band-muted)] [--base-gradient-color:var(--t-dark-band-accent)]"
                duration={1.35}
                spread={1}
                zDistance={1}
                scaleDistance={1.08}
                rotateYDistance={18}
              >
                Trending AI & Corporate Courses
              </TextShimmerWave>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--t-dark-band-muted)] sm:text-lg">
              Click the side previews, use the progress bars below, or let the showcase
              glide through all 10 high-demand UAE skill programmes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setPauseOnHover((prev) => !prev)}
              aria-pressed={!pauseOnHover}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--t-dark-band-accent)]"
            >
              {pauseOnHover ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                  Pause on Hover: On
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                  Continuous Autoplay
                </>
              )}
            </button>
            <Link
              href="/services/professional-corporate-ai"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)]"
            >
              View All 10 Courses
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6 px-2 sm:px-4">
        <CalendlyCarousel
          items={carouselItems}
          autoPlayInterval={5500}
          pauseOnHover={pauseOnHover}
        />
      </div>
    </section>
  );
}
