import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { serviceDivisions } from "@/data/services";
import { SocialLinks } from "@/components/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-[var(--t-border)] bg-[var(--t-dark-band)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Mentorix Institute Home">
              <Image
                src="/images/mentorix-logo-light.png"
                alt="Mentorix Institute"
                width={200}
                height={45}
                sizes="200px"
                className="h-10 w-auto object-contain sm:h-11"
              />
            </Link>
            <p className="mt-2 text-xs font-medium text-[var(--t-dark-band-eyebrow)]">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--t-dark-band-muted)]">
              {siteConfig.positioning}. Guiding working professionals, families, and
              organisations across Dubai and the UAE.
            </p>
            <div className="mt-5 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[var(--t-dark-band-eyebrow)]">
              “{siteConfig.coreBelief}”
            </div>
            <div className="mt-6">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)]">
                Follow &amp; Connect
              </p>
              <SocialLinks size="md" tone="footer" />
            </div>
          </div>

          {/* Explore Pages */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center text-[var(--t-dark-band-muted)] transition-colors hover:text-[var(--t-dark-band-accent)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 6 Specialist Divisions */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)]">
              Our Divisions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceDivisions.map((div) => (
                <li key={div.slug}>
                  <Link
                    href={`/services/${div.slug}`}
                    className="group inline-flex items-start gap-2 text-[var(--t-dark-band-muted)] transition-colors hover:text-[var(--t-dark-band-accent)]"
                  >
                    <span className="font-mono text-xs font-semibold text-[var(--t-dark-band-accent)]">
                      {div.number}
                    </span>
                    <span>{div.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dubai Office Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--t-dark-band-eyebrow)]">
              Dubai Campus &amp; Office
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--t-dark-band-muted)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                <a href={siteConfig.phoneHref} className="hover:text-[var(--t-dark-band-accent)]">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--t-dark-band-accent)]">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                <span>{siteConfig.workingHours}</span>
              </li>
            </ul>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--t-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] transition-colors hover:bg-[var(--t-accent-hover)]"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-7 text-xs text-[var(--t-dark-band-eyebrow)] sm:flex-row sm:items-center">
          <p>
            © {siteConfig.established} {siteConfig.name}. All rights reserved. ·{" "}
            {siteConfig.domain}
          </p>
          <p className="text-[var(--t-dark-band-muted)]">
            Al Karama, Dubai, UAE · Established {siteConfig.established}
          </p>
        </div>
      </div>
    </footer>
  );
}
