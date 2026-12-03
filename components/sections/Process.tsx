"use client";

import { processSteps } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GradientFrame } from "@/components/motion/GradientFrame";
import { useProcessLine } from "@/components/motion/useProcessLine";
import { cn } from "@/lib/utils";

type ProcessProps = {
  title?: string;
  description?: string;
};

export function Process({
  title = "Our Application **Development Process**",
  description = "Working with Ethical Technology, you ensure predictably successful results each time. Our streamlined process keeps delivery competitive and honest.",
}: ProcessProps) {
  const { rootRef, lineRef } = useProcessLine();

  return (
    <section className="section-pad">
      <Container>
        <SectionHeading title={title} description={description} />
        <div ref={rootRef} className="relative mx-auto max-w-5xl">
          <div
            aria-hidden
            className="absolute bottom-4 left-6 top-4 w-px md:left-1/2"
          >
            <div
              ref={lineRef}
              data-process-line
              className="h-full w-full origin-top scale-y-0 bg-gradient-to-b from-[#7C3AED] via-[#3B82F6] to-[#22D3EE]"
            />
          </div>
          <ol className="flex flex-col gap-8">
            {processSteps.map((step, index) => {
              const left = index % 2 === 0;
              return (
                <li key={step.step} className="relative">
                  <div
                    data-process-node
                    className="absolute left-6 top-6 z-10 -translate-x-1/2 md:left-1/2"
                  >
                    <span
                      data-node-glow
                      className="absolute inset-0 rounded-full bg-[#7C3AED]/50 blur-md"
                    />
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#BB9AFF]/70 bg-[var(--background)] font-mono text-sm">
                      {step.step}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "pl-16 md:w-[calc(50%-2.75rem)] md:pl-0",
                      left ? "md:mr-auto" : "md:ml-auto"
                    )}
                  >
                    <GradientFrame>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                          {step.description}
                        </p>
                      </div>
                    </GradientFrame>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
