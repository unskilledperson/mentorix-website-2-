import type { Metadata } from "next";
import Image from "next/image";
import { ServicesAnimatedList } from "@/components/ServicesAnimatedList";
import { CoursesFilterExplorer } from "@/components/CoursesFilterExplorer";

export const metadata: Metadata = {
  title: "Services & Programmes",
  description:
    "Explore Mentorix Institute's 6 specialist divisions: Trending Professional & Corporate Courses, Logistics & Supply Chain Training, University Admissions & Distance Education, Language Training & Study Abroad, School Tuition (Grades 7–12), and Attestation & Equivalency.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services & Programmes | Mentorix Institute",
    description:
      "Explore Mentorix Institute's 6 specialist divisions and 24 career and academic programmes in Dubai, UAE.",
    url: "/services",
    images: ["/images/heroes/hero-services.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero with Unique Services Image */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-hero-bg)] py-14 text-[var(--t-hero-fg)] sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                Six Specialist Divisions
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Career-First AI, Logistics &amp; Global Education Services
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--t-hero-muted)] sm:text-lg">
                Expand any of our 6 updated divisions below to view included courses,
                delivery schedules, and outcomes — or filter all 24 programmes by keyword.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-2.5 shadow-lg">
                <Image
                  src="/images/heroes/hero-services.jpg"
                  alt="Professionals collaborating on AI, cloud, and logistics analytics courses in Dubai"
                  width={1280}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="aspect-video w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--t-card)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[var(--t-ink)] sm:text-3xl">
              Interactive Divisions Dropdown List
            </h2>
            <p className="mt-2 text-sm text-[var(--t-muted)]">
              Click or tap any row (01–06) to expand details, or open its full dedicated
              page.
            </p>
          </div>
          <ServicesAnimatedList />
        </div>
      </section>

      <section className="border-t border-[var(--t-border)] bg-[var(--t-page-bg)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <span className="inline-flex rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
              Programme Directory
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[var(--t-ink)]">
              Filter All 24 Courses &amp; Advisory Tracks
            </h2>
          </div>
          <CoursesFilterExplorer />
        </div>
      </section>
    </>
  );
}
