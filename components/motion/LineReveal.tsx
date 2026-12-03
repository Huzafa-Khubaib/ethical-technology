"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function LineReveal({
  lines,
  className,
}: {
  lines: readonly string[];
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div className={className}>
      {lines.map((line, index) => (
        <motion.p
          key={`${index}-${line.slice(0, 24)}`}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={cn("text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]", index > 0 && "mt-4")}
        >
          {line}
        </motion.p>
      ))}
    </div>
  );
}
