import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, User } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { getDivisionBySlug } from "@/data/services";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | Mentorix Institute`,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedDivision = getDivisionBySlug(post.divisionSlug);

  return (
    <article className="bg-[var(--t-card)] py-14 sm:py-18">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--t-accent-text)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Articles
        </Link>

        <header className="mt-6 border-b border-[var(--t-border)] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[var(--t-surface)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--t-muted)]">
              <Clock className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
              {post.readTime} · {post.publishedAt}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[var(--t-ink)] sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[var(--t-muted)]">{post.excerpt}</p>

          <div className="mt-5 flex items-center gap-2.5 text-sm text-[var(--t-ink)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--t-surface-soft)] text-[var(--t-accent-text)] ring-1 ring-[var(--t-border)]">
              <User className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="font-semibold">{post.author}</span>
              <span className="text-[var(--t-muted)]"> · {post.authorRole}</span>
            </div>
          </div>
        </header>

        <div className="mt-8 rounded-2xl border border-[var(--t-border)] bg-[var(--t-surface-soft)] p-6">
          <h2 className="font-display text-lg font-bold text-[var(--t-ink)]">
            Key Takeaways
          </h2>
          <ul className="mt-3 space-y-2">
            {post.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--t-ink)]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent-text)]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-[var(--t-ink)]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-[var(--t-muted)]">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {relatedDivision && (
          <div className="mt-12 rounded-3xl bg-[var(--t-dark-band)] p-7 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)]">
              Related Mentorix Division ({relatedDivision.number})
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold">
              {relatedDivision.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--t-dark-band-muted)]">{relatedDivision.headline}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/services/${relatedDivision.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] hover:bg-[var(--t-accent-hover)]"
              >
                Explore Division
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/contact?division=${encodeURIComponent(
                  relatedDivision.title
                )}#enquiry-form`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Book Free Consultation
              </Link>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
