"use client";

import React, { useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

export type TextShimmerWaveProps = {
  children: string;
  as?: React.ElementType;
  className?: string;
  duration?: number;
  zDistance?: number;
  xDistance?: number;
  yDistance?: number;
  scaleDistance?: number;
  rotateYDistance?: number;
  spread?: number;
  transition?: Transition;
};

/**
 * Character-by-character 3D wave & color shimmer headline effect.
 * Splits by word boundaries so wrapping never breaks mid-word on narrow screens,
 * keeps screen-reader output intact via aria-label, and honors reduced motion.
 */
export function TextShimmerWave({
  children,
  as: Component = "p",
  className,
  duration = 1,
  zDistance = 10,
  xDistance = 2,
  yDistance = -2,
  scaleDistance = 1.1,
  rotateYDistance = 10,
  spread = 1,
  transition,
}: TextShimmerWaveProps) {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { amount: 0.1 });
  const shouldAnimate = !prefersReduced && inView;
  const MotionComponent = useMemo(
    () => motion.create(Component),
    [Component]
  );

  const wordGroups = useMemo(() => {
    const rawTokens = children.split(/(\s+)/);
    let offset = 0;
    return rawTokens.map((token) => {
      const startIndex = offset;
      offset += token.length;
      return {
        token,
        isSpace: /^\s+$/.test(token),
        startIndex,
      };
    });
  }, [children]);
  const totalChars = children.length || 1;

  if (prefersReduced) {
    return (
      <Component
        className={cn(
          "inline-block [--base-color:#E8F2FA] [--base-gradient-color:#5EB1EF]",
          className
        )}
        style={{ color: "var(--base-color)" }}
      >
        {children}
      </Component>
    );
  }

  return (
    <MotionComponent
      ref={rootRef}
      aria-label={children}
      className={cn(
        "relative inline-block [perspective:500px]",
        "[--base-color:#a1a1aa] [--base-gradient-color:#000]",
        className
      )}
      style={{
        color: "var(--base-color)",
      }}
    >
      {wordGroups.map((group, tokenIdx) => {
        if (group.isSpace) {
          return (
            <span key={`space-${tokenIdx}`} aria-hidden="true">
              {" "}
            </span>
          );
        }

        const chars = group.token.split("");

        return (
          <span
            key={`word-${tokenIdx}`}
            aria-hidden="true"
            className="inline-block whitespace-nowrap [transform-style:preserve-3d]"
          >
            {chars.map((char, charIdx) => {
              const globalIdx = group.startIndex + charIdx;
              const delay =
                (globalIdx * duration * (1 / spread)) / totalChars;

              return (
                <motion.span
                  key={`char-${globalIdx}`}
                  className="inline-block [transform-style:preserve-3d]"
                  initial={{
                    translateZ: 0,
                    scale: 1,
                    rotateY: 0,
                    color: "var(--base-color)",
                  }}
                  animate={
                    shouldAnimate
                      ? {
                          translateZ: [0, zDistance, 0],
                          translateX: [0, xDistance, 0],
                          translateY: [0, yDistance, 0],
                          scale: [1, scaleDistance, 1],
                          rotateY: [0, rotateYDistance, 0],
                          color: [
                            "var(--base-color)",
                            "var(--base-gradient-color)",
                            "var(--base-color)",
                          ],
                        }
                      : undefined
                  }
                  transition={{
                    duration,
                    repeat: Infinity,
                    repeatDelay: (totalChars * 0.05) / spread,
                    delay,
                    ease: "easeInOut",
                    ...transition,
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </MotionComponent>
  );
}
