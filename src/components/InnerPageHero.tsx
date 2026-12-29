import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

type InnerPageHeroProps = {
  eyebrow: string;
  title: string;
  description: ReactNode;
  imageSrc: string;
  imageAlt: string;
  breadcrumbLabel?: string;
  children?: ReactNode;
};

/**
 * Full-bleed 16:9 documentary hero for inner pages.
 * Pairs left-aligned headings and actions over a theme-matched directional scrim
 * with photography composed in the right two-thirds of the frame.
 */
export function InnerPageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  breadcrumbLabel,
  children,
}: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--t-border)] bg-[var(--t-dark-band-deep)] text-[var(--t-dark-band-fg)]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[76%_24%] lg:object-[72%_center]"
      />

      {/* Mobile directional legibility scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--t-dark-band-deep) 88%, transparent) 0%, color-mix(in srgb, var(--t-dark-band-deep) 78%, transparent) 62%, color-mix(in srgb, var(--t-dark-band-deep) 90%, transparent) 100%)",
        }}
      />

      {/* Desktop left-negative-space directional scrim keeping subjects sunlit on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in srgb, var(--t-dark-band-deep) 94%, transparent) 0%, color-mix(in srgb, var(--t-dark-band-deep) 86%, transparent) 36%, color-mix(in srgb, var(--t-dark-band-deep) 46%, transparent) 55%, rgba(0, 0, 0, 0.06) 78%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[420px] max-w-7xl items-center px-4 py-14 sm:min-h-[470px] sm:px-6 sm:py-16 lg:min-h-[520px] lg:py-20">
        <div className="max-w-xl lg:max-w-[540px]">
          {breadcrumbLabel && (
            <nav
              aria-label="Breadcrumb"
              className="mb-3 flex items-center gap-2 text-xs font-medium text-[var(--t-dark-band-eyebrow)]"
            >
              <Link
                href="/"
                className="transition-colors hover:text-[var(--t-dark-band-fg)] hover:underline"
              >
                Home
              </Link>
              <span aria-hidden="true" className="opacity-60">
                /
              </span>
              <span className="text-[var(--t-dark-band-fg)] opacity-90">
                {breadcrumbLabel}
              </span>
            </nav>
          )}

          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)] backdrop-blur-sm">
            {eyebrow}
          </span>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--t-dark-band-fg)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--t-dark-band-muted)] sm:text-lg">
            {description}
          </p>

          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}
