"use client";

import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { bindLenis } from "@/components/motion/lenisStore";

export function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce !== false) return;

    let cancelled = false;
    let frame = 0;
    let destroy: (() => void) | undefined;

    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        autoRaf: false,
        anchors: true,
        stopInertiaOnNavigate: true,
      });
      bindLenis(lenis);
      const loop = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
      destroy = () => {
        cancelAnimationFrame(frame);
        lenis.destroy();
        bindLenis(null);
      };
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [reduce]);

  return null;
}
