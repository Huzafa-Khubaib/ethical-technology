"use client";

import { homePdfs } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { GradientFrame } from "@/components/motion/GradientFrame";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function PdfDownloads() {
  return (
    <section className="section-pad">
      <Container>
        <GradientFrame>
          <div className="grid items-center gap-10 p-6 md:p-10 lg:grid-cols-2">
            <div>
              <SectionHeading align="left" title={homePdfs.title} className="mb-8" />
              <Stagger className="space-y-8">
                {homePdfs.items.map((item) => (
                  <StaggerItem key={item.title}>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                    <Button href={item.href} className="mt-4" size="sm">
                      Download PDF
                    </Button>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <ParallaxImage
              src={homePdfs.image}
              alt="Download guides illustration"
              fit="contain"
              className="mx-auto aspect-square w-full max-w-md"
            />
          </div>
        </GradientFrame>
      </Container>
    </section>
  );
}
