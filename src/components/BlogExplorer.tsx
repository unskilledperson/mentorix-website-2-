"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";

export function BlogExplorer() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))],
    []
  );
  const [activeCategory, setActiveCategory] = useState("All");

  const visiblePosts = useMemo(
    () =>
      activeCategory === "All"
        ? blogPosts
        : blogPosts.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeCategory === cat
                ? "bg-[var(--t-accent)] text-[var(--t-accent-fg)]"
                : "border border-[var(--t-border)] bg-[var(--t-surface-soft)] text-[var(--t-ink)] hover:border-[var(--t-accent)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--t-accent)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--t-surface)] px-3 py-1 text-xs font-semibold text-[var(--t-ink)]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[var(--t-muted)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[var(--t-ink)]">
                <Link href={`/blog/${post.slug}`} className="hover:text-[var(--t-accent-text)]">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--t-muted)]">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--t-border)] pt-4">
              <span className="text-xs font-medium text-[var(--t-muted)]">
                {post.publishedAt}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--t-accent-text)] hover:underline"
              >
                Read Guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
