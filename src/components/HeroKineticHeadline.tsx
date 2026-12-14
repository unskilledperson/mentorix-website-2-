"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WORDS = ["AI skills", "NRI seats", "online degrees", "global careers"];

export function HeroKineticHeadline() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  return (
    <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--t-hero-fg)] sm:text-5xl lg:text-6xl">
      <span className="block">Real-world</span>
      <span className="mt-1 inline-flex min-h-[1.15em] items-center overflow-hidden text-[var(--t-accent-text)]">
        {prefersReduced ? (
          <span>{WORDS[0]}</span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={WORDS[index]}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {WORDS[index]}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
      <span className="block">
        by guidance<span className="text-[var(--t-accent)]">.</span>
      </span>
    </h1>
  );
}
