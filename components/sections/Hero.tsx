"use client";

import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import { homeHero } from "@/data/home";
import { techStack } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TypedText } from "@/components/ui/TypedText";
import { Magnetic } from "@/components/motion/Magnetic";
import { WordReveal } from "@/components/motion/WordReveal";
import { LogoMarquee } from "@/components/motion/LogoMarquee";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

const pills = techStack.slice(0, 4);
const pillSpots = [
  "left-0 top-4 anim-bob",
  "right-0 top-10 anim-bob-late",
  "bottom-10 left-0 anim-bob-late",
  "bottom-4 right-2 anim-bob",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-8">
      <Container className="grid items-center gap-12 py-10 lg:grid-cols-2 lg:py-16">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-white/5 px-3.5 py-1.5 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
            <span className="font-mono text-xs text-[#67E8F9]">{company.tagline}</span>
          </div>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[64px] lg:leading-[72px] lg:tracking-[-2px]">
            <WordReveal text={homeHero.title} />
            <span className="mt-1 block min-h-[1.15em] bg-gradient-to-r from-[#BB9AFF] via-[#ADC6FF] to-[#22D3EE] bg-clip-text text-transparent">
              <TypedText
                strings={homeHero.typedWords}
                typeSpeed={40}
                backSpeed={20}
                backDelay={2400}
                cursorClassName="bg-[#22D3EE]"
              />
            </span>
          </h1>
          <p className="mt-6 max-w-prose text-base leading-7 text-[var(--muted)] sm:text-lg">
            {homeHero.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <Button href={homeHero.primaryCta.href} variant="gradient" size="lg">
                {homeHero.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button href={homeHero.secondaryCta.href} variant="secondary" size="lg">
                {homeHero.secondaryCta.label}
              </Button>
            </Magnetic>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-8">
          <div aria-hidden className="anim-orbit pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 rounded-full border border-[#7C3AED]/40 sm:h-96 sm:w-96" />
          <div aria-hidden className="anim-orbit-reverse pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 rounded-full border border-[#22D3EE]/35 sm:h-80 sm:w-80" />
          <div className="anim-bob relative w-full rounded-3xl bg-gradient-to-br from-white/25 via-[#7C3AED]/45 to-[#22D3EE]/45 p-px shadow-2xl shadow-[#7C3AED]/20">
            <div className="overflow-hidden rounded-[23px] bg-[var(--card-solid)] p-2 backdrop-blur-xl">
              <ParallaxImage
                src={homeHero.image}
                alt="Technology consulting illustration"
                priority
                fit="contain"
                className="aspect-square w-full"
                sizes="(max-width: 768px) 100vw, 420px"
              />
            </div>
          </div>
          {pills.map((pill, index) => (
            <div
              key={pill.name}
              className={`absolute hidden items-center gap-2 rounded-full border border-white/15 bg-[var(--card-solid)] px-3.5 py-2 shadow-lg shadow-[#7C3AED]/20 backdrop-blur-xl sm:flex ${pillSpots[index]}`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]" />
              <span className="font-mono text-xs">{pill.name}</span>
            </div>
          ))}
        </div>
      </Container>

      <div className="border-y border-white/10 bg-white/5 backdrop-blur-xl">
        <Container className="flex flex-col gap-4 py-5">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-[var(--muted)]">{company.location}</p>
            <div className="flex items-center gap-2 text-[var(--muted)]">
              <span aria-hidden className="flex h-8 w-5 items-start justify-center rounded-full border border-current p-1">
                <span className="anim-bob h-2 w-1 rounded-full bg-[#22D3EE]" />
              </span>
              <span className="font-mono text-xs">Scroll</span>
            </div>
          </div>
          <LogoMarquee />
        </Container>
      </div>
    </section>
  );
}
