"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Palette } from "lucide-react";
import { THEME_OPTIONS, type ThemeId } from "@/lib/themes";
import { useMentorixTheme } from "@/components/ThemeProvider";

export function ThemeSwitcher({
  compact = false,
  onDark = false,
}: {
  compact?: boolean;
  onDark?: boolean;
}) {
  const { theme, setTheme } = useMentorixTheme();
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const current =
    THEME_OPTIONS.find((opt) => opt.id === theme) ?? THEME_OPTIONS[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOut = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOut);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOut);
    };
  }, []);

  const chooseTheme = (id: ThemeId) => {
    setTheme(id);
    setOpen(false);
  };

  return (
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Change website colour theme (current: ${current.name})`}
        className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-xs transition-colors ${
          onDark
            ? "border-white/25 bg-white/10 text-white hover:border-[#69BAF7] hover:bg-white/15"
            : "border-[var(--t-border)] bg-[var(--t-surface)] text-[var(--t-ink)] hover:border-[var(--t-accent)]"
        }`}
      >
        <Palette
          className={`h-3.5 w-3.5 ${onDark ? "text-[#B8D5E6]" : "text-[var(--t-accent-text)]"}`}
          aria-hidden="true"
        />
        <span className="flex items-center gap-1" aria-hidden="true">
          <span
            className="h-3 w-3 rounded-full ring-1 ring-black/15"
            style={{ backgroundColor: current.swatches.main }}
          />
          <span
            className="h-3 w-3 rounded-full ring-1 ring-black/15"
            style={{ backgroundColor: current.swatches.second }}
          />
          <span
            className="h-3 w-3 rounded-full ring-1 ring-black/15"
            style={{ backgroundColor: current.swatches.loud }}
          />
        </span>
        {!compact && <span className="hidden xl:inline">{current.name}</span>}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute right-0 top-full z-50 mt-2 w-72 rounded-2xl border border-[var(--t-border)] bg-[var(--t-card)] p-3 shadow-xl sm:w-80"
          >
            <div className="mb-2 flex items-center justify-between px-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--t-accent-text)]">
                Colour Theme &amp; Font
              </span>
              <span className="text-[11px] font-medium text-[var(--t-muted)]">
                {current.fontLabel}
              </span>
            </div>

            <div className="space-y-1.5">
              {THEME_OPTIONS.map((opt) => {
                const active = opt.id === theme;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => chooseTheme(opt.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition-all ${
                      active
                        ? "border-[var(--t-accent)] bg-[var(--t-surface)]"
                        : "border-transparent hover:border-[var(--t-border)] hover:bg-[var(--t-surface)]/70"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-display text-sm font-bold text-[var(--t-ink)]">
                          {opt.name}
                        </p>
                        {active && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent-text)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--t-muted)]">
                        {opt.subtitle} · {opt.fontLabel}
                      </p>
                    </div>

                    {/* 60 / 30 / 10 Swatch Bar */}
                    <div
                      className="flex h-7 w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-black/15"
                      aria-hidden="true"
                    >
                      <span
                        className="h-full w-[55%]"
                        style={{ backgroundColor: opt.swatches.main }}
                      />
                      <span
                        className="h-full w-[28%]"
                        style={{ backgroundColor: opt.swatches.second }}
                      />
                      <span
                        className="h-full w-[17%]"
                        style={{ backgroundColor: opt.swatches.loud }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
