import type { Metadata } from "next";
import { InnerPageHero } from "@/components/InnerPageHero";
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
      <InnerPageHero
        breadcrumbLabel="Blog"
        eyebrow="Mentorix Insights & Guides"
        title="Practical Guides on AI Skills, NRI Admissions & UAE Credentials"
        imageSrc="/images/heroes/hero-blog.jpg"
        imageAlt="Education researcher and writer working at a sunlit oak desk in Dubai"
        description="Actionable articles written by our corporate trainers, admissions counsellors, and credential specialists in Dubai."
      />

      <section className="bg-[var(--t-card)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <BlogExplorer />
        </div>
      </section>
    </>
  );
}
