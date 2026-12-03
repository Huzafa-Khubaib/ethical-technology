"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getFeaturedProjects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function FeaturedProjects() {
  const projects = getFeaturedProjects().slice(0, 3);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion || projects.length < 2) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % projects.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, projects.length]);

  return (
    <section className="section-pad bg-section-alt">
      <Container>
        <Reveal>
          <SectionHeading title="A glimpse of what we have delivered to our **amazing customers.**" />
        </Reveal>

        <div
          className="relative mx-auto max-w-5xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              {projects.map((project, i) =>
                i === active ? (
                  <motion.article
                    key={project.slug}
                    initial={
                      reduceMotion ? false : { opacity: 0, x: 40 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, x: -40 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="px-1 sm:px-4"
                  >
                    <div className="grid items-center gap-8 rounded-2xl bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(81,1,201,0.12)] md:grid-cols-2 md:p-10 dark:bg-[var(--card)]">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-xl"
                      >
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          className="object-cover transition duration-500 hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 400px"
                        />
                      </Link>
                      <div>
                        <p className="text-sm font-semibold text-purple-600">
                          {project.category}
                        </p>
                        <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="muted mt-4 text-sm leading-relaxed">
                          {project.summary}
                        </p>
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="mt-6 inline-flex text-sm font-bold text-ink-900 underline-offset-4 hover:underline dark:text-white"
                        >
                          Show project
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ) : null
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {projects.map((project, i) => (
              <button
                key={project.slug}
                type="button"
                aria-label={`Show project ${i + 1}`}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  i === active ? "w-8 bg-purple-600" : "w-2.5 bg-ink-900/20"
                )}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
