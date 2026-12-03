"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const viewport = useRef<HTMLDivElement>(null);

  return (
    <div ref={viewport} className="overflow-hidden">
      <motion.div
        drag={reduce ? false : "x"}
        dragConstraints={viewport}
        dragElastic={0.06}
        dragDirectionLock
        className="flex w-max cursor-grab gap-6 py-2 active:cursor-grabbing"
      >
        <AnimatePresence mode="popLayout">
          {projects.map((project, index) => (
            <motion.article
              layout
              key={project.slug}
              data-cursor="View"
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-[min(84vw,420px)] shrink-0"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="pro-card flex h-full flex-col overflow-hidden p-0"
              >
                <div className="relative aspect-[16/10] bg-[var(--section-alt)]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#BB9AFF]">
                    {project.category} · {project.year}
                  </p>
                  <h3 className="mt-2 text-lg font-bold">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {project.summary}
                  </p>
                  <span className="mt-4 inline-flex text-sm font-semibold text-[#67E8F9]">
                    Show project
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
