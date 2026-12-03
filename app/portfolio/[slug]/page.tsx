import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { company } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${company.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <section className="section-pad bg-section-alt">
      <Container className="max-w-4xl">
        <Reveal>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to portfolio
          </Link>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-purple-600">
            {project.category} · {project.year} · {project.client}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            {project.title}
          </h1>
          <p className="muted mt-4 text-lg leading-relaxed">{project.summary}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-purple-50">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <div className="pro-card p-6">
              <h2 className="text-xl font-bold">Overview</h2>
              <p className="muted mt-3 leading-relaxed">{project.description}</p>
            </div>
            <aside className="pro-card p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-purple-600">
                Tech stack
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-purple-700 dark:bg-purple-600/20 dark:text-purple-200"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-purple-600">
                Results
              </h2>
              <ul className="muted mt-3 space-y-2 text-sm">
                {project.results.map((result) => (
                  <li key={result}>• {result}</li>
                ))}
              </ul>
            </aside>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="/contact">Start a similar project</Button>
          <Button href="/portfolio" variant="secondary">
            More projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
