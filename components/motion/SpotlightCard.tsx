"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(0, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 20 });
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const glow = useMotionValue(0);

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    rotateY.set((x / rect.width - 0.5) * 8);
    rotateX.set((0.5 - y / rect.height) * 8);
    spotX.set(x);
    spotY.set(y);
    glow.set(1);
  }

  return (
    <div className={cn("relative h-full overflow-hidden rounded-3xl p-px", className)}>
      <div
        aria-hidden
        className={cn(
          "border-spin-base pointer-events-none absolute left-1/2 top-1/2 h-[170%] w-[170%] bg-[conic-gradient(from_0deg,#7C3AED,#3B82F6,#22D3EE,#7C3AED)]",
          reduce ? "opacity-60" : "animate-border-spin"
        )}
      />
      <div className="relative h-full" style={{ perspective: 900 }}>
        <motion.div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={() => {
            rotateX.set(0);
            rotateY.set(0);
            glow.set(0);
          }}
          style={reduce ? undefined : { rotateX, rotateY }}
          className="relative h-full overflow-hidden rounded-[23px] bg-[var(--card-solid)] backdrop-blur-xl"
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-0"
            style={{ x: spotX, y: spotY, opacity: glow }}
          >
            <div className="h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22D3EE]/25 blur-2xl" />
          </motion.div>
          <div className="relative z-10 h-full">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}
