"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function CustomCursor() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce !== false) return;
    const fine = window.matchMedia("(pointer: fine)");
    const sync = () => setOn(fine.matches);
    sync();
    fine.addEventListener("change", sync);
    return () => fine.removeEventListener("change", sync);
  }, [reduce]);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let frame = 0;
    let currentLabel = "";

    const paint = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      if (label.current) {
        label.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(12px, -50%)`;
      }
      frame = requestAnimationFrame(paint);
    };

    const onMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target instanceof Element ? event.target : null;
      const native = target?.closest("input, textarea, select, [contenteditable='true']");
      root.classList.toggle("cursor-native", Boolean(native));
      const host = target?.closest("[data-cursor]");
      const next = host instanceof HTMLElement ? host.dataset.cursor ?? "" : "";
      if (next !== currentLabel && label.current) {
        currentLabel = next;
        label.current.textContent = next;
        label.current.style.opacity = next ? "1" : "0";
      }
    };

    frame = requestAnimationFrame(paint);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      root.classList.remove("has-custom-cursor", "cursor-native");
    };
  }, [on]);

  if (!on) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[80] h-9 w-9 rounded-full border border-[#22D3EE]/80"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[80] h-1.5 w-1.5 rounded-full bg-white"
      />
      <div
        ref={label}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[80] rounded-full border border-white/15 bg-[#18161D]/90 px-2.5 py-1 font-mono text-[11px] text-white opacity-0"
      />
    </>
  );
}
