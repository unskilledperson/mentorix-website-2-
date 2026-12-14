"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ArrowUpRight,
  ChevronDown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { serviceDivisions } from "@/data/services";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { useMentorixTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const pathname = usePathname();
  const { theme } = useMentorixTheme();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isDarkNav = theme === "midnight-coral";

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
    <header
      className="sticky top-0 z-40 border-b border-[var(--t-border)] backdrop-blur-md transition-colors"
      style={{ backgroundColor: "var(--t-nav-bg)" }}
    >
      {/* Top utility strip */}
      <div className="hidden border-b border-[var(--t-border)]/70 bg-[var(--t-surface-soft)] text-xs text-[var(--t-muted)] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <p className="font-medium">
            {siteConfig.address} · {siteConfig.workingHours}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--t-ink)] transition-colors hover:text-[var(--t-accent-text)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--t-accent-text)]" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-[var(--t-accent-text)] hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg py-1 pr-2 transition-opacity hover:opacity-85"
          aria-label="Mentorix Institute Home"
        >
          <img
            src={
              isDarkNav
                ? "/images/mentorix-logo-light.png"
                : "/images/mentorix-logo-transparent.png"
            }
            alt="Mentorix Institute"
            width={200}
            height={45}
            className="h-9 w-auto object-contain sm:h-11"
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
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                      active || servicesOpen
                        ? "bg-[var(--t-card)] text-[var(--t-accent-text)] ring-1 ring-[var(--t-border)]"
                        : "text-[var(--t-ink)] hover:bg-[var(--t-card)]/80 hover:text-[var(--t-accent-text)]"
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
                        className="absolute left-0 top-full z-50 mt-2 w-[460px] rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-3 shadow-xl"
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
                                    <p className="mt-0.5 text-xs text-[var(--t-muted)] line-clamp-1">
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
                className={`inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--t-card)] text-[var(--t-accent-text)] ring-1 ring-[var(--t-border)]"
                    : "text-[var(--t-ink)] hover:bg-[var(--t-card)]/80 hover:text-[var(--t-accent-text)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeSwitcher />
          <Link
            href="/contact#enquiry-form"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-accent-fg)] shadow-sm transition-colors hover:bg-[var(--t-accent-hover)]"
          >
            Let&apos;s Collaborate
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Theme Switcher + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--t-border)] bg-[var(--t-card)] text-[var(--t-ink)] transition-colors hover:border-[var(--t-accent)]"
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
            className="overflow-hidden border-t border-[var(--t-border)] bg-[var(--t-card)] lg:hidden"
          >
            <div className="max-h-[calc(100vh-80px)] overflow-y-auto px-4 pb-6 pt-3 shadow-lg">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {siteConfig.navLinks.map((link) => {
                  const active = isActive(link.href);

                  if (link.href === "/services") {
                    return (
                      <div key={link.href} className="rounded-xl bg-[var(--t-surface-soft)]">
                        <div className="flex items-center justify-between">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className={`flex min-h-[46px] flex-1 items-center rounded-l-xl px-4 py-2.5 text-base font-semibold ${
                              active ? "text-[var(--t-accent-text)]" : "text-[var(--t-ink)]"
                            }`}
                          >
                            Services (All Divisions)
                          </Link>
                          <button
                            type="button"
                            aria-expanded={mobileServicesOpen}
                            aria-label="Toggle services division list"
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            className="inline-flex min-h-[46px] min-w-[46px] cursor-pointer items-center justify-center text-[var(--t-ink)]"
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
                                    className="flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[var(--t-card)] px-3 py-2 text-sm font-medium text-[var(--t-ink)] ring-1 ring-[var(--t-border)]"
                                  >
                                    <span className="font-mono text-xs font-bold text-[var(--t-accent-text)]">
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
                          ? "bg-[var(--t-surface-soft)] text-[var(--t-accent-text)]"
                          : "text-[var(--t-ink)] hover:bg-[var(--t-surface-soft)]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--t-border)] pt-4">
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
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--t-border)] bg-[var(--t-surface-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--t-ink)]"
                >
                  <Phone className="h-4 w-4 text-[var(--t-accent-text)]" aria-hidden="true" />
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
