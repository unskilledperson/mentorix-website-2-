"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  ArrowUpRight,
  ChevronDown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { serviceDivisions } from "@/data/services";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { SocialLinks } from "@/components/SocialLinks";

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[var(--t-dark-band)] text-[var(--t-dark-band-fg)] shadow-md">
      {/* Top utility strip: Contact Phone + Email on left, Social Media Icons on right (no address/time) */}
      <div className="border-b border-white/10 bg-[var(--t-dark-band-deep)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-4 text-xs sm:gap-6 sm:text-sm">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[var(--t-dark-band-eyebrow)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-[var(--t-dark-band-muted)] transition-colors hover:text-white hover:underline"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--t-dark-band-eyebrow)]" aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>

          <SocialLinks size="sm" tone="dark-header" className="hidden sm:flex" />
        </div>
      </div>

      {/* Main nav bar (slightly taller box size) */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-[18px]">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
          aria-label="Mentorix Institute Home"
        >
          <Image
            src="/images/mentorix-logo-light.png"
            alt="Mentorix Institute"
            width={220}
            height={50}
            priority
            sizes="(max-width: 640px) 176px, 220px"
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);

            if (link.href === "/services") {
              return (
                <div
                  key={link.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active || servicesOpen
                        ? "bg-white/15 text-white ring-1 ring-white/25"
                        : "text-[var(--t-dark-band-muted)] hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute left-0 top-full z-50 mt-2 w-[460px] rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-3 text-[var(--t-ink)] shadow-xl"
                      >
                        <div className="mb-2 flex items-center justify-between px-2.5 pt-1">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--t-accent-text)]">
                            5 Priority Divisions
                          </span>
                          <Link
                            href="/services"
                            onClick={() => setServicesOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--t-ink)] hover:text-[var(--t-accent-text)]"
                          >
                            All 22 Programmes
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>

                        <ul className="space-y-1">
                          {serviceDivisions.map((div) => (
                            <li key={div.slug}>
                              <Link
                                href={`/services/${div.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-start justify-between gap-3 rounded-xl p-2.5 transition-colors hover:bg-[var(--t-surface-soft)]"
                              >
                                <div className="flex items-start gap-3">
                                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--t-dark-band)] font-mono text-xs font-bold text-white group-hover:bg-[var(--t-accent)] group-hover:text-[var(--t-accent-fg)]">
                                    {div.number}
                                  </span>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <p className="font-display text-sm font-semibold text-[var(--t-ink)] group-hover:text-[var(--t-accent-text)]">
                                        {div.title}
                                      </p>
                                      {div.isFlagship && (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--t-accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--t-accent-fg)]">
                                          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                          Flagship
                                        </span>
                                      )}
                                    </div>
                                    <p className="mt-0.5 line-clamp-1 text-xs text-[var(--t-muted)]">
                                      {div.focus}
                                    </p>
                                  </div>
                                </div>
                                <ArrowRight
                                  className="mt-1 h-4 w-4 shrink-0 text-[var(--t-muted)] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-[var(--t-accent-text)] group-hover:opacity-100"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-[46px] items-center rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-white/15 text-white ring-1 ring-white/25"
                    : "text-[var(--t-dark-band-muted)] hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeSwitcher onDark />
          <Link
            href="/contact#enquiry-form"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] shadow-sm transition-colors hover:bg-[var(--t-accent-hover)]"
          >
            Let&apos;s Collaborate
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Theme Switcher + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher compact onDark />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition-colors hover:border-[var(--t-dark-band-accent)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/15 bg-[var(--t-dark-band)] text-[var(--t-dark-band-fg)] lg:hidden"
          >
            <div
              data-lenis-prevent
              className="max-h-[calc(100vh-96px)] overflow-y-auto px-4 pb-6 pt-3 shadow-lg"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {siteConfig.navLinks.map((link) => {
                  const active = isActive(link.href);

                  if (link.href === "/services") {
                    return (
                      <div key={link.href} className="rounded-xl bg-white/5">
                        <div className="flex items-center justify-between">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className={`flex min-h-[46px] flex-1 items-center rounded-l-xl px-4 py-2.5 text-base font-semibold ${
                              active ? "text-[var(--t-dark-band-accent)]" : "text-white"
                            }`}
                          >
                            Services (All Divisions)
                          </Link>
                          <button
                            type="button"
                            aria-expanded={mobileServicesOpen}
                            aria-label="Toggle services division list"
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            className="inline-flex min-h-[46px] min-w-[46px] cursor-pointer items-center justify-center text-white"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-200 ${
                                mobileServicesOpen ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {mobileServicesOpen && (
                            <motion.ul
                              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="space-y-1 overflow-hidden px-3 pb-3"
                            >
                              {serviceDivisions.map((div) => (
                                <li key={div.slug}>
                                  <Link
                                    href={`/services/${div.slug}`}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[var(--t-dark-band-elevated)] px-3 py-2 text-sm font-medium text-white ring-1 ring-white/15"
                                  >
                                    <span className="font-mono text-xs font-bold text-[var(--t-dark-band-accent)]">
                                      {div.number}
                                    </span>
                                    <span className="truncate">{div.title}</span>
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[46px] items-center rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                        active
                          ? "bg-white/15 text-white"
                          : "text-[var(--t-dark-band-muted)] hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 flex flex-col gap-3 border-t border-white/15 pt-4">
                <SocialLinks size="sm" tone="dark-header" />
                <Link
                  href="/contact#enquiry-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-3 text-sm font-semibold text-[var(--t-accent-fg)]"
                >
                  Book Free Consultation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4 text-[var(--t-dark-band-accent)]" aria-hidden="true" />
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
