"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { homePdfs } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function PdfDownloads() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-pad bg-white dark:bg-[var(--background)]">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              align="left"
              title={homePdfs.title}
              className="mb-8"
            />
            <div className="space-y-8">
              {homePdfs.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="muted mt-2 max-w-md text-sm leading-relaxed">
                      {item.description}
                    </p>
                    <Button href={item.href} className="mt-4" size="sm">
                      Download PDF
                    </Button>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <motion.div
              className="relative mx-auto w-full max-w-md"
              animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={homePdfs.image}
                alt="Download guides illustration"
                width={560}
                height={560}
                className="h-auto w-full drop-shadow-xl"
              />
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
