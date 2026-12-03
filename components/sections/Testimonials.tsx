"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const count = testimonials.length;
  const active = testimonials[index];
  const previous = testimonials[(index - 1 + count) % count];
  const next = testimonials[(index + 1) % count];

  useEffect(() => {
    if (reduceMotion || count < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 6500);
    return () => window.clearInterval(id);
  }, [reduceMotion, count]);

  return (
    <section className="section-pad">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Clients who value honesty"
          description="Real feedback from startups and SMBs who chose transparent delivery."
        />
        <div className="grid items-center gap-4 md:grid-cols-[0.7fr_1.4fr_0.7fr]">
          <Peek quote={previous.quote} name={previous.name} hiddenOnMobile />
          <div className="pro-card relative p-8 md:p-10">
            <Quote className="absolute right-6 top-6 h-10 w-10 text-[#22D3EE]/30" aria-hidden />
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.94, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 1.04, filter: "blur(8px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-lg font-medium leading-relaxed sm:text-xl">“{active.quote}”</p>
                <footer className="mt-6">
                  <cite className="not-italic">
                    <span className="block font-semibold">{active.name}</span>
                    <span className="text-sm text-[var(--muted)]">
                      {active.role}, {active.company}
                    </span>
                  </cite>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-2" role="tablist" aria-label="Testimonials">
                {testimonials.map((item, itemIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={itemIndex === index}
                    aria-label={`Show testimonial ${itemIndex + 1}`}
                    className={cn(
                      "h-2.5 rounded-full",
                      itemIndex === index ? "w-6 bg-[#7C3AED]" : "w-2.5 bg-white/20"
                    )}
                    onClick={() => setIndex(itemIndex)}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--card-border)]"
                  aria-label="Previous testimonial"
                  onClick={() => setIndex((current) => (current - 1 + count) % count)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--card-border)]"
                  aria-label="Next testimonial"
                  onClick={() => setIndex((current) => (current + 1) % count)}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          <Peek quote={next.quote} name={next.name} hiddenOnMobile />
        </div>
      </Container>
    </section>
  );
}

function Peek({
  quote,
  name,
  hiddenOnMobile,
}: {
  quote: string;
  name: string;
  hiddenOnMobile?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pro-card scale-95 p-6 opacity-50 blur-[2px]",
        hiddenOnMobile && "hidden md:block"
      )}
    >
      <p className="line-clamp-4 text-sm leading-relaxed">“{quote}”</p>
      <p className="mt-4 text-sm font-semibold">{name}</p>
    </div>
  );
}
