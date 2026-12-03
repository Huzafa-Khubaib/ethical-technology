import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { company } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import dynamic from "next/dynamic";
import { ContactForm } from "@/components/sections/ContactForm";

const Globe = dynamic(
  () => import("@/components/motion/Globe").then((mod) => mod.Globe),
  { loading: () => <div className="h-64" /> }
);

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ethical Technology for a free quote. Transparent pricing and honest timelines.",
  openGraph: {
    title: `Contact | ${company.name}`,
    description: "Get a free quote for your next software project.",
  },
};

function whatsappHref(number: string) {
  const digits = number.replace(/[^\d+]/g, "").replace(/^\+/, "");
  return `https://wa.me/${digits}`;
}

export default function ContactPage() {
  return (
    <section className="section-pad bg-section-alt">
      <Container>
        <Reveal>
          <SectionHeading
            title="Don’t Hesitate to Contact us **for any Information.**"
            description="Contact us by filling out our contact form. We’d love to discuss your ideas and look forward to bringing them to life!"
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <aside className="pro-card h-fit space-y-6 p-6 sm:p-8">
              <div>
                <h2 className="text-lg font-bold">Get In Touch</h2>
                <p className="muted mt-2 text-sm leading-relaxed">
                  Prefer WhatsApp or email? Reach us directly — clear next steps,
                  no sales theater.
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  href={`mailto:${company.email}`}
                  variant="secondary"
                  className="w-full justify-start rounded-full"
                >
                  <Mail className="h-4 w-4 text-purple-600" aria-hidden />
                  {company.email}
                </Button>
                <Button
                  href={whatsappHref(company.whatsapp)}
                  variant="secondary"
                  className="w-full justify-start rounded-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4 text-purple-600" aria-hidden />
                  WhatsApp {company.phone}
                </Button>
              </div>

              <ul className="muted space-y-2 text-sm">
                <li>• Transparent pricing on every proposal</li>
                <li>• Honest timelines before kickoff</li>
                <li>• Client data privacy by default</li>
              </ul>
              <Globe />
            </aside>
          </Reveal>

          <Reveal delay={0.06}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
