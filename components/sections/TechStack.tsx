import { techStack } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function TechStack() {
  return (
    <section className="section-pad bg-section-alt">
      <Container>
        <Reveal>
          <SectionHeading title="Development **Tools and Technologies**" />
        </Reveal>
        <Reveal>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {techStack.map((tech) => (
              <li
                key={tech.name}
                className="flex h-20 items-center justify-center rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 text-center text-sm font-semibold text-ink-800 shadow-sm dark:text-white"
                title={tech.category}
              >
                {tech.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
