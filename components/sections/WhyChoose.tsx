"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { company } from "@/data/company";
import { homeAbout, homeEngagement } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function WhyChoose() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="section-pad bg-section-alt">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <motion.div
                className="relative mx-auto aspect-square w-full max-w-md"
                animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={homeAbout.image}
                  alt="Where people and technology meet"
                  fill
                  className="object-contain drop-shadow-xl"
                  sizes="(max-width: 768px) 100vw, 420px"
                />
              </motion.div>
            </Reveal>
            <Reveal delay={0.08}>
              <SectionHeading
                align="left"
                title={homeAbout.title}
                className="mb-6"
              />
              <div className="space-y-4">
                {homeAbout.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="muted text-sm leading-relaxed sm:text-[15px]">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white dark:bg-[var(--background)]">
        <Container>
          <Reveal>
            <SectionHeading title={homeEngagement.title} />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {homeEngagement.cards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.06}>
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="flex h-full flex-col rounded-2xl border border-[var(--card-border)] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:bg-[var(--card)]"
                >
                  <div className="relative mb-5 h-16 w-16">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      className="object-contain"
                      sizes="64px"
                    />
                  </div>
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="muted mt-3 flex-1 text-sm leading-relaxed">
                    {card.description}
                  </p>
                  <div className="mt-6">
                    <Button href={card.href} variant="gradient" size="sm">
                      {card.cta}
                    </Button>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {company.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.04}>
                <div className="text-center">
                  <p className="text-4xl font-bold text-ink-900 dark:text-white sm:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink-500">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
