"use client";

import { Code2, Smartphone, AppWindow, BadgeCheck, ArrowRight } from "lucide-react";
import { homeExperts } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const icons = {
  code: Code2,
  mobile: Smartphone,
  window: AppWindow,
  check: BadgeCheck,
} as const;

const spans = [
  "md:col-span-8",
  "md:col-span-4 md:row-span-2",
  "md:col-span-4",
  "md:col-span-4",
];

export function ServicesOverview() {
  return (
    <section className="section-pad">
      <Container>
        <SectionHeading align="left" title={homeExperts.title} />
        <Stagger className="grid items-stretch gap-6 md:grid-cols-12">
          {homeExperts.cards.map((card, index) => {
            const Icon = icons[card.icon as keyof typeof icons] ?? Code2;
            return (
              <StaggerItem key={card.title} className={spans[index] ?? "md:col-span-4"}>
                <SpotlightCard>
                  <article className="flex h-full flex-col justify-between gap-6 p-6 md:p-8">
                    <div>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#BB9AFF]/40 bg-[#7C3AED]/20 text-[#67E8F9]">
                        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight">{card.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                        {card.description}
                      </p>
                    </div>
                    <Button href={card.href} variant="ghost" size="sm" className="w-fit px-0 text-[#67E8F9]">
                      Learn More
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Button>
                  </article>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
          <StaggerItem className="md:col-span-12">
            <SpotlightCard>
              <div className="flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center md:px-8">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {homeExperts.missingTitle.split(/\*\*(.*?)\*\*/).map((part, index) =>
                    index % 2 === 1 ? (
                      <span
                        key={index}
                        className="bg-gradient-to-r from-[#BB9AFF] via-[#ADC6FF] to-[#22D3EE] bg-clip-text text-transparent"
                      >
                        {part}
                      </span>
                    ) : (
                      <span key={index}>{part}</span>
                    )
                  )}
                </h3>
                <Button href={homeExperts.missingCta.href} variant="gradient">
                  {homeExperts.missingCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </SpotlightCard>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
