import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { company } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected projects from Ethical Technology. Tell us which real case studies to feature next.",
  openGraph: {
    title: `Portfolio | ${company.name}`,
    description: "Featured software projects for startups and SMBs.",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="section-pad bg-section-alt">
        <Container>
          <Reveal>
            <SectionHeading
              title="A glimpse of what we have delivered to our **amazing customers.**"
              description="Placeholder projects for now — share the list you want added and we’ll plug them into data/projects.ts."
            />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.04}>
                <article className="pro-card h-full overflow-hidden p-0">
                  <Link href={`/portfolio/${project.slug}`} className="block h-full">
                    <div className="relative aspect-[16/10] bg-purple-50">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        className="object-cover transition duration-500 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                        {project.category} · {project.year}
                      </p>
                      <h2 className="mt-2 text-lg font-bold">{project.title}</h2>
                      <p className="muted mt-2 text-sm leading-relaxed">
                        {project.summary}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-700 dark:bg-purple-600/20 dark:text-purple-200"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-4 inline-flex text-sm font-semibold underline-offset-4 hover:underline">
                        Show project
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
