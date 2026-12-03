"use client";

import { Code2, Smartphone, AppWindow, BadgeCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { homeExperts } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const icons = {
  code: Code2,
  mobile: Smartphone,
  window: AppWindow,
  check: BadgeCheck,
} as const;

const blobs: Record<string, string> = {
  pink: "bg-[#F9A8D4]",
  blue: "bg-[#7DD3FC]",
  yellow: "bg-[#FDE047]",
  coral: "bg-[#FB7185]",
};

export function ServicesOverview() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="-mt-4 bg-white section-pad dark:bg-[var(--background)]">
      <Container>
        <Reveal>
          <SectionHeading title={homeExperts.title} />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeExperts.cards.map((card, index) => {
            const Icon = icons[card.icon as keyof typeof icons] ?? Code2;
            return (
              <Reveal key={card.title} delay={index * 0.05}>
                <motion.article
                  whileHover={
                    reduceMotion ? undefined : { y: -8, scale: 1.01 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] dark:bg-[var(--card)] dark:shadow-none dark:ring-1 dark:ring-white/10"
                >
                  <motion.div
                    className={`mb-5 flex h-16 w-16 items-center justify-center rounded-[40%_60%_55%_45%/50%_45%_55%_50%] ${blobs[card.blob]}`}
                    animate={
                      reduceMotion
                        ? undefined
                        : { rotate: [0, 3, -3, 0], y: [0, -3, 0] }
                    }
                    transition={{
                      duration: 5 + index,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Icon
                      className="h-7 w-7 text-ink-900"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </motion.div>
                  <h3 className="text-lg font-bold text-purple-600">
                    {card.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-700 dark:text-white/70">
                    {card.description}
                  </p>
                  <div className="mt-5">
                    <Button href={card.href} variant="gradient" size="sm">
                      Learn More
                    </Button>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-2xl font-bold tracking-tight">
              {homeExperts.missingTitle.split(/\*\*(.*?)\*\*/).map((part, i) =>
                i % 2 === 1 ? (
                  <span key={i} className="text-brand">
                    {part}
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </h3>
            <Button href={homeExperts.missingCta.href} variant="gradient">
              {homeExperts.missingCta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
