"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

function LenisRouteSync() {
  const pathname = usePathname();
  const lenis = useLenis();

  // Sync Lenis state on App Router navigation and browser back/forward
  useEffect(() => {
    lenis?.reset();
  }, [pathname, lenis]);

  useEffect(() => {
    const handlePopState = () => {
      lenis?.reset();
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [lenis]);

  return null;
}

const LENIS_OPTIONS = {
  lerp: 0.1,
  anchors: true,
  stopInertiaOnNavigate: true,
  autoToggle: true,
  respectReducedMotion: true,
} as const;

export function SmoothScrollProvider() {
  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <LenisRouteSync />
    </ReactLenis>
  );
}
