"use client";

import { getFeaturedProjects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCarousel } from "@/components/motion/ProjectCarousel";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section className="section-pad">
      <Container>
        <SectionHeading title="A glimpse of what we have delivered to our **amazing customers.**" />
        <ProjectCarousel projects={projects} />
      </Container>
    </section>
  );
}
