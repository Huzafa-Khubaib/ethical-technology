import dynamic from "next/dynamic";
import { homeContact } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";

const Globe = dynamic(
  () => import("@/components/motion/Globe").then((mod) => mod.Globe),
  { loading: () => <div className="mx-auto h-64 w-64" /> }
);

export function HomeContact() {
  return (
    <section className="section-pad">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" title={homeContact.title} className="mb-4" />
            <h3 className="text-lg font-bold">{homeContact.subtitle}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)]">
              {homeContact.description}
            </p>
            <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
              Get In Touch
            </p>
            <div className="mt-6">
              <Globe />
            </div>
          </div>
          <div className="pro-card p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
