"use client";

import { motion, useReducedMotion } from "framer-motion";
import { company } from "@/data/company";

const spots = [
  "left-[18%] top-[28%]",
  "left-[32%] top-[48%]",
  "right-[16%] top-[40%]",
];

export function Globe() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto h-64 w-64" aria-hidden>
      <motion.div
        className="absolute inset-0"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <defs>
            <radialGradient id="et-globe" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.35" />
              <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="76" fill="url(#et-globe)" stroke="#BB9AFF" strokeOpacity="0.75" />
          <ellipse cx="100" cy="100" rx="76" ry="26" fill="none" stroke="#22D3EE" strokeOpacity="0.7" />
          <ellipse cx="100" cy="100" rx="76" ry="48" fill="none" stroke="#3B82F6" strokeOpacity="0.45" />
          <ellipse cx="100" cy="100" rx="26" ry="76" fill="none" stroke="#BB9AFF" strokeOpacity="0.55" />
          <ellipse cx="100" cy="100" rx="50" ry="76" fill="none" stroke="#67E8F9" strokeOpacity="0.35" />
          <path d="M24 100h152" stroke="white" strokeOpacity="0.28" />
        </svg>
      </motion.div>
      {company.offices.map((office, index) => (
        <span
          key={office.title}
          className={`absolute ${spots[index % spots.length]} max-w-[7rem] -translate-x-1/2 -translate-y-1/2`}
        >
          <span className="mb-1 block h-2 w-2 rounded-full bg-[#22D3EE] shadow-[0_0_12px_#22D3EE]" />
          <span className="font-mono text-[10px] text-[var(--muted)]">{office.title}</span>
        </span>
      ))}
    </div>
  );
}
