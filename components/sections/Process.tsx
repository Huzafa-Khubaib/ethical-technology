import { processSteps } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const colors = [
  "bg-accent-pink",
  "bg-accent-yellow",
  "bg-accent-blue",
  "bg-accent-orange",
  "bg-accent-green",
  "bg-purple-600",
];

export function Process() {
  return (
    <section className="section-pad">
      <Container>
        <Reveal>
          <SectionHeading
            title="Our Application **Development Process**"
            description="Working with Ethical Technology, you ensure predictably successful results each time. Our streamlined process keeps delivery competitive and honest."
          />
        </Reveal>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.04}>
              <li className="pro-card relative h-full p-6">
                <span
                  className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${colors[index % colors.length]}`}
                >
                  {step.step}
                </span>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="muted mt-2 text-sm leading-relaxed">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
