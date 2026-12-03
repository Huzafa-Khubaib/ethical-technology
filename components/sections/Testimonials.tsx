"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const active = testimonials[index];

  return (
    <section className="section-pad">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="Clients who value honesty"
            description="Real feedback from startups and SMBs who chose transparent delivery."
          />
        </Reveal>

        <Reveal>
          <div className="glass relative mx-auto max-w-3xl rounded-3xl p-8 md:p-10">
            <Quote
              className="absolute right-6 top-6 h-10 w-10 text-accent-emerald/30"
              aria-hidden
            />
            <blockquote>
              <p className="text-lg font-medium leading-relaxed sm:text-xl">
                “{active.quote}”
              </p>
              <footer className="mt-6">
                <cite className="not-italic">
                  <span className="block font-semibold text-foreground">
                    {active.name}
                  </span>
                  <span className="muted text-sm">
                    {active.role}, {active.company}
                  </span>
                </cite>
              </footer>
            </blockquote>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-2" role="tablist" aria-label="Testimonials">
                {testimonials.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={cn(
                      "h-2.5 w-2.5 rounded-full transition",
                      i === index
                        ? "bg-ethical-gradient w-6"
                        : "bg-navy-600/30 dark:bg-white/20"
                    )}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--card-border)]"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setIndex(
                      (current) =>
                        (current - 1 + testimonials.length) % testimonials.length
                    )
                  }
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--card-border)]"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setIndex((current) => (current + 1) % testimonials.length)
                  }
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
