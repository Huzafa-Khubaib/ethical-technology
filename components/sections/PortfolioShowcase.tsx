"use client";

import { useMemo, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { projects } from "@/data/projects";
import { ProjectCarousel } from "@/components/motion/ProjectCarousel";
import { cn } from "@/lib/utils";

export function PortfolioShowcase() {
  const filters = useMemo(() => {
    const tags = new Set<string>();
    for (const project of projects) {
      tags.add(project.category);
      for (const tag of project.tags) tags.add(tag);
    }
    return ["All", ...tags];
  }, []);
  const [filter, setFilter] = useState("All");
  const shown = projects.filter(
    (project) =>
      filter === "All" ||
      project.category === filter ||
      project.tags.includes(filter)
  );

  return (
    <LayoutGroup>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Project filters">
        {filters.map((item) => {
          const active = item === filter;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium",
                active ? "text-white" : "text-[var(--muted)]"
              )}
            >
              {active ? (
                <motion.span
                  layoutId="portfolio-filter"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#004395]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative">{item}</span>
            </button>
          );
        })}
      </div>
      <ProjectCarousel projects={shown} />
    </LayoutGroup>
  );
}
