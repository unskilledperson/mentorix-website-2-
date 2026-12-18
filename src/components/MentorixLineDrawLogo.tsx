"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Exact closed-contour vector paths matching the official Mentorix Institute
 * dual-arch "M" ribbon mark (/public/images/mentorix-logo-light.png).
 */
const LEFT_RIBBON_PATH =
  "M 4.0 21.8 L 14.2 11.6 C 17.0 8.8 21.5 8.8 24.3 11.6 L 33.4 20.7 C 34.8 22.1 35.6 24.0 35.6 26.0 L 35.6 40.5 A 5.5 5.5 0 0 1 24.6 40.5 L 24.6 21.3 C 24.6 19.6 22.6 18.8 21.4 20.0 L 11.8 29.6 A 5.5 5.5 0 0 1 4.0 21.8 Z";

const RIGHT_RIBBON_PATH =
  "M 27.4 15.8 L 33.2 10.0 C 36.0 7.2 40.5 7.2 43.3 10.0 L 55.4 22.1 C 56.8 23.5 57.6 25.4 57.6 27.4 L 57.6 40.5 A 5.5 5.5 0 0 1 46.6 40.5 L 46.6 20.5 C 46.6 18.5 44.2 17.5 42.7 19.0 L 35.2 23.6 L 27.4 15.8 Z";

// Module-level session guard so navigation/remounts play the entrance once only.
let hasPlayedIntro = false;

export interface MentorixLineDrawLogoProps {
  className?: string;
  href?: string;
}

export function MentorixLineDrawLogo({
  className,
  href = "/",
}: MentorixLineDrawLogoProps) {
  const prefersReduced = useReducedMotion();
  const [shouldAnimate] = useState<boolean>(() => !hasPlayedIntro);

  useEffect(() => {
    hasPlayedIntro = true;
  }, []);

  const skipIntro = prefersReduced === true || !shouldAnimate;

  return (
    <Link
      href={href}
      aria-label="Mentorix Institute Home"
      className={cn(
        "group inline-flex h-10 shrink-0 items-center rounded-lg py-0.5 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--t-dark-band-accent)] sm:h-11",
        className
      )}
    >
      <motion.span
        className="inline-flex h-full items-center gap-2.5 sm:gap-3"
        whileHover={prefersReduced ? undefined : { scale: 1.03 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
      >
        {/* SVG M-Ribbon Icon Mark */}
        <svg
          viewBox="0 0 62 49"
          fill="none"
          aria-hidden="true"
          className="h-9 w-auto shrink-0 sm:h-10"
        >
          {/* Left Ribbon: Solid Fill Reveal (0.9s - 1.4s) */}
          <motion.path
            d={LEFT_RIBBON_PATH}
            fill="#B6DDFA"
            initial={skipIntro ? { fillOpacity: 1 } : { fillOpacity: 0 }}
            animate={{ fillOpacity: 1 }}
            transition={
              skipIntro
                ? { duration: 0 }
                : { delay: 0.9, duration: 0.5, ease: "easeOut" }
            }
          />
          {/* Left Ribbon: Outline Trace (0.0s - 1.2s, fades out 0.95s - 1.4s) */}
          <motion.path
            d={LEFT_RIBBON_PATH}
            fill="none"
            stroke="var(--t-dark-band-eyebrow, #B6DDFA)"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={
              skipIntro
                ? { pathLength: 1, opacity: 0 }
                : { pathLength: 0, opacity: 0 }
            }
            animate={
              skipIntro
                ? { pathLength: 1, opacity: 0 }
                : { pathLength: 1, opacity: [0, 1, 1, 0] }
            }
            transition={
              skipIntro
                ? { duration: 0 }
                : {
                    pathLength: { duration: 1.2, ease: "easeInOut" },
                    opacity: {
                      duration: 1.4,
                      times: [0, 0.08, 0.68, 1],
                      ease: "easeInOut",
                    },
                  }
            }
          />

          {/* Right Ribbon: Solid Fill Reveal (0.9s - 1.4s) */}
          <motion.path
            d={RIGHT_RIBBON_PATH}
            fill="#69BAF7"
            initial={skipIntro ? { fillOpacity: 1 } : { fillOpacity: 0 }}
            animate={{ fillOpacity: 1 }}
            transition={
              skipIntro
                ? { duration: 0 }
                : { delay: 0.9, duration: 0.5, ease: "easeOut" }
            }
          />
          {/* Right Ribbon: Outline Trace (0.0s - 1.2s, fades out 0.95s - 1.4s) */}
          <motion.path
            d={RIGHT_RIBBON_PATH}
            fill="none"
            stroke="var(--t-dark-band-accent, #69BAF7)"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={
              skipIntro
                ? { pathLength: 1, opacity: 0 }
                : { pathLength: 0, opacity: 0 }
            }
            animate={
              skipIntro
                ? { pathLength: 1, opacity: 0 }
                : { pathLength: 1, opacity: [0, 1, 1, 0] }
            }
            transition={
              skipIntro
                ? { duration: 0 }
                : {
                    pathLength: { delay: 0.08, duration: 1.12, ease: "easeInOut" },
                    opacity: {
                      delay: 0.08,
                      duration: 1.32,
                      times: [0, 0.08, 0.68, 1],
                      ease: "easeInOut",
                    },
                  }
            }
          />
        </svg>

        {/* Stage 3: Wordmark Slide (0.6s - 1.1s) */}
        <motion.span
          initial={skipIntro ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={
            skipIntro
              ? { duration: 0 }
              : { delay: 0.6, duration: 0.5, ease: "easeOut" }
          }
          className="flex flex-col justify-center leading-none select-none"
        >
          <span className="font-[family-name:var(--font-lexend)] text-[16px] font-semibold tracking-[0.07em] text-white sm:text-[18px]">
            MENTORIX
          </span>
          <span className="mt-0.5 font-[family-name:var(--font-lexend)] text-[14px] font-normal tracking-[0.11em] text-white/95 sm:text-[16px]">
            INSTITUTE
          </span>
        </motion.span>
      </motion.span>
    </Link>
  );
}
