"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { subscribeLenis } from "@/components/motion/lenisStore";

export function useProcessLine() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce !== false) return;
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || !line) return;

    let revert: (() => void) | undefined;
    let unsub: (() => void) | undefined;
    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (cancelled || !entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        void (async () => {
          const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
            import("gsap"),
            import("gsap/ScrollTrigger"),
          ]);
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const ctx = gsap.context(() => {
            gsap.set(line, { scaleY: 0, transformOrigin: "top center" });
            gsap.to(line, {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top 75%",
                end: "bottom 60%",
                scrub: 0.35,
              },
            });
            root.querySelectorAll<HTMLElement>("[data-process-node]").forEach((node) => {
              const glow = node.querySelector<HTMLElement>("[data-node-glow]");
              if (!glow) return;
              gsap.set(glow, { opacity: 0.2 });
              gsap.to(glow, {
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: node,
                  start: "top 72%",
                  toggleActions: "play none none reverse",
                },
              });
            });
          }, root);
          revert = () => ctx.revert();
          unsub = subscribeLenis(() => ScrollTrigger.update());
        })();
      },
      { rootMargin: "200px" }
    );

    observer.observe(root);
    return () => {
      cancelled = true;
      observer.disconnect();
      unsub?.();
      revert?.();
    };
  }, [reduce]);

  return { rootRef, lineRef };
}
