import { faqs } from "@/data/faq";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FaqSection() {
  return (
    <section className="section-pad">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionHeading title="Frequently Asked **Questions**" />
        </Reveal>
        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
      </Container>
    </section>
  );
}
