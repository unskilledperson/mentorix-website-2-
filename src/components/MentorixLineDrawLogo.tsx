"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Exact closed-contour vector paths matched 1:1 to /public/images/mentorix-logo-light.png
 * (coordinate space: 326 x 203, icon rendered at h-10 sm:h-12).
 */
const LEFT_RIBBON_PATH =
  "M 16.5 64.0 L 62.5 18.0 C 76.5 4.0 98.5 4.0 112.5 18.0 L 189.0 94.5 C 195.6 101.1 199.0 109.8 199.0 119.0 L 199.0 158.5 A 35.5 35.5 0 0 1 128.0 158.5 L 128.0 92.0 C 128.0 76.0 115.0 71.0 104.0 80.0 L 67.5 115.0 A 36.0 36.0 0 0 1 16.5 64.0 Z";

const RIGHT_RIBBON_PATH =
  "M 156.5 44.5 L 178.0 23.0 C 192.0 9.0 214.0 9.0 228.0 23.0 L 304.5 99.5 C 311.2 106.2 315.0 115.2 315.0 124.5 L 315.0 158.5 A 36.0 36.0 0 0 1 243.0 158.5 L 243.0 92.0 C 243.0 76.0 230.0 71.0 219.0 80.0 L 205.5 93.5 L 156.5 44.5 Z";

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
        "group inline-flex shrink-0 items-center rounded-lg py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--t-dark-band-accent)]",
        className
      )}
    >
      <motion.span
        className="inline-flex items-center gap-[8px] sm:gap-[10px]"
        whileHover={prefersReduced ? undefined : { scale: 1.03 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
      >
        {/* SVG M-Ribbon Icon Mark (exact proportions of original PNG mark) */}
        <svg
          viewBox="0 0 326 203"
          fill="none"
          aria-hidden="true"
          className="h-10 w-auto shrink-0 sm:h-12"
        >
          {/* Left Ribbon: Solid Fill Reveal (0.9s - 1.4s) */}
          <motion.path
            d={LEFT_RIBBON_PATH}
            fill="#B6DDFA"
            className="motion-reduce:[fill-opacity:1_!important]"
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
            className="motion-reduce:[opacity:0_!important]"
            stroke="var(--t-dark-band-eyebrow, #B6DDFA)"
            strokeWidth={7.5}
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
            className="motion-reduce:[fill-opacity:1_!important]"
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
            className="motion-reduce:[opacity:0_!important]"
            stroke="var(--t-dark-band-accent, #69BAF7)"
            strokeWidth={7.5}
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

        {/* Stage 3: Exact Original MENTORIX INSTITUTE Wordmark Slide (0.6s - 1.1s) */}
        <motion.span
          initial={skipIntro ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={
            skipIntro
              ? { duration: 0 }
              : { delay: 0.6, duration: 0.5, ease: "easeOut" }
          }
          className="inline-flex shrink-0 items-center motion-reduce:[opacity:1_!important] motion-reduce:[transform:none_!important]"
        >
          <Image
            src="/images/mentorix-wordmark-light.png"
            alt="Mentorix Institute"
            width={554}
            height={203}
            priority
            sizes="(max-width: 640px) 110px, 132px"
            className="h-10 w-auto object-contain sm:h-12"
          />
        </motion.span>
      </motion.span>
    </Link>
  );
}
