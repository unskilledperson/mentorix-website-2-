import type { Metadata } from "next";
import Image from "next/image";
import { BlogExplorer } from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog & Career Insights",
  description:
    "Guides from Mentorix Institute Dubai on AI upskilling for UAE professionals, NRI admissions to India, online degrees, study abroad, school tuition, and MOFA attestation.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog & Career Insights | Mentorix Institute",
    description:
      "Actionable guides from Mentorix Institute Dubai on AI careers, NRI admissions, study abroad, and UAE attestation.",
    url: "/blog",
    images: ["/images/heroes/hero-blog.jpg"],
  },
};

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-[var(--t-border)] bg-[var(--t-hero-bg)] py-14 text-[var(--t-hero-fg)] sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full border border-[var(--t-border)] bg-[var(--t-card)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                Mentorix Insights &amp; Guides
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Practical Guides on AI Skills, NRI Admissions &amp; UAE Credentials
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--t-hero-muted)] sm:text-lg">
                Actionable articles written by our corporate trainers, admissions
                counsellors, and credential specialists in Dubai.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[var(--t-border)] bg-[var(--t-card)] p-2.5 shadow-lg">
                <Image
                  src="/images/heroes/hero-blog.jpg"
                  alt="Editorial reading desk overlooking Dubai skyline"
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

      <section className="bg-[var(--t-card)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <BlogExplorer />
        </div>
      </section>
    </>
  );
}
