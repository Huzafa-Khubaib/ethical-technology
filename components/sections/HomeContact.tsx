import { homeContact } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";

export function HomeContact() {
  return (
    <section className="section-pad bg-white dark:bg-[var(--background)]">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              align="left"
              title={homeContact.title}
              className="mb-4"
            />
            <h3 className="text-lg font-bold">{homeContact.subtitle}</h3>
            <p className="muted mt-3 max-w-md text-sm leading-relaxed">
              {homeContact.description}
            </p>
            <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-ink-500">
              Get In Touch
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
