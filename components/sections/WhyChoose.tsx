"use client";

import { company } from "@/data/company";
import { homeAbout, homeEngagement } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { LineReveal } from "@/components/motion/LineReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { GradientFrame } from "@/components/motion/GradientFrame";
import Image from "next/image";

export function WhyChoose() {
  return (
    <>
      <section className="section-pad">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <ParallaxImage
              src={homeAbout.image}
              alt="Where people and technology meet"
              fit="contain"
              className="mx-auto aspect-square w-full max-w-md rounded-3xl bg-[var(--card)]"
            />
            <div>
              <SectionHeading align="left" title={homeAbout.title} className="mb-6" />
              <LineReveal lines={homeAbout.paragraphs} />
            </div>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">
            {company.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="bg-gradient-to-r from-[#BB9AFF] via-[#ADC6FF] to-[#22D3EE] bg-clip-text text-4xl font-bold tabular-nums text-transparent sm:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-[var(--muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad pt-0">
        <Container>
          <SectionHeading title={homeEngagement.title} />
          <div className="grid gap-6 md:grid-cols-2">
            {homeEngagement.cards.map((card) => (
              <GradientFrame key={card.title} spin>
                <article className="flex h-full flex-col p-8">
                  <div className="relative mb-5 h-16 w-16">
                    <Image src={card.image} alt="" fill className="object-contain" sizes="64px" />
                  </div>
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {card.description}
                  </p>
                  <div className="mt-6">
                    <Button href={card.href} variant="gradient" size="sm">
                      {card.cta}
                    </Button>
                  </div>
                </article>
              </GradientFrame>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
