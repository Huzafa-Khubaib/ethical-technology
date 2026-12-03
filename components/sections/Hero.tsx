"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { homeHero } from "@/data/home";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TypedText } from "@/components/ui/TypedText";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative -mt-[80px] overflow-hidden bg-gradient-to-br from-[#5B15D9] via-[#5101C9] to-[#3A1599] pb-24 pt-[80px] text-white md:pb-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, 24, 0], y: [0, 16, 0], scale: [1, 1.05, 1] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-10 top-10 h-80 w-80 rounded-full bg-[#7C3AED]/40 blur-3xl"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, -20, 0], y: [0, 28, 0], scale: [1, 1.08, 1] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-1/3 h-64 w-64 rounded-full bg-[#A78BFA]/20 blur-3xl"
          animate={
            reduceMotion ? undefined : { x: [0, 18, 0], y: [0, -22, 0] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Container className="relative grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-8 lg:py-16">
        <div className="max-w-xl">
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
          >
            <span className="block">{homeHero.title}</span>
            <span className="mt-1 block min-h-[1.15em]">
              <TypedText
                strings={homeHero.typedWords}
                typeSpeed={40}
                backSpeed={20}
                backDelay={2400}
                className="text-white"
                cursorClassName="bg-white"
              />
            </span>
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg"
          >
            {homeHero.subtitle}
          </motion.p>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button href={homeHero.primaryCta.href} variant="white" size="lg">
              {homeHero.primaryCta.label}
            </Button>
            <Button href={homeHero.secondaryCta.href} variant="white" size="lg">
              {homeHero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={
            reduceMotion
              ? { opacity: 1, scale: 1 }
              : {
                  opacity: 1,
                  scale: 1,
                  y: [0, -12, 0],
                }
          }
          transition={
            reduceMotion
              ? { delay: 0.1, duration: 0.5 }
              : {
                  opacity: { delay: 0.1, duration: 0.5 },
                  scale: { delay: 0.1, duration: 0.5 },
                  y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="relative mx-auto w-full max-w-xl"
        >
          <Image
            src={homeHero.image}
            alt="Technology consulting illustration"
            width={720}
            height={560}
            priority
            className="h-auto w-full drop-shadow-2xl"
          />
        </motion.div>
      </Container>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-white dark:bg-[var(--background)] md:h-24"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
      />
    </section>
  );
}
