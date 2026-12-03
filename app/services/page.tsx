import type { Metadata } from "next";
import Image from "next/image";
import {
  Apple,
  Smartphone,
  Layers,
  Monitor,
  Briefcase,
  Clock3,
  Users,
  HelpCircle,
} from "lucide-react";
import {
  collaborationModels,
  mobileStyleServices,
  processSteps,
  servicesDetailed,
  techStack,
} from "@/data/services";
import { faqs } from "@/data/faq";
import { company } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web, mobile, backend, UI/UX and DevOps services from Ethical Technology — transparent pricing and honest delivery.",
  openGraph: {
    title: `Services | ${company.name}`,
    description:
      "Detailed services for web, backend, mobile, design, and ongoing support.",
  },
};

const serviceIcons = {
  ios: Apple,
  android: Smartphone,
  hybrid: Layers,
  windows: Monitor,
} as const;

const collabIcons = {
  project: Briefcase,
  hourly: Clock3,
  dedicated: Users,
  unsure: HelpCircle,
} as const;

const blobColors = {
  purple: "bg-purple-600",
  orange: "bg-accent-orange",
  blue: "bg-accent-blue",
  green: "bg-accent-green",
  pink: "bg-accent-pink",
  yellow: "bg-accent-yellow",
} as const;

const iconColors = {
  pink: "text-accent-pink",
  yellow: "text-accent-yellow",
  blue: "text-accent-blue",
  green: "text-accent-green",
  purple: "text-purple-600",
} as const;

export default function ServicesPage() {
  return (
    <>
      {/* Hero — matches Provelopers mobile services hero */}
      <section className="section-pad bg-section-alt">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Trusted Mobile App{" "}
                <span className="text-brand">Development Company</span>
              </h1>
              <p className="muted mt-4 text-lg font-medium text-ink-800 dark:text-white/80">
                Turn your custom mobile app development project into a success.
              </p>
              <ul className="muted mt-6 space-y-3 text-sm leading-relaxed sm:text-base">
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600" />
                  Benefit from seasoned mobile app developers to build outstanding
                  applications.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600" />
                  Constant communication so you stay updated on every step of
                  outsourcing.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600" />
                  Your dedicated team is set to reach goals without distractions —
                  with ethical, transparent delivery.
                </li>
              </ul>
              <div className="mt-8">
                <Button href="/contact" size="lg">
                  Discuss your Project
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <Image
                src="/illustrations/hero-banner.svg"
                alt="Mobile app development illustration"
                width={720}
                height={560}
                className="mx-auto h-auto w-full max-w-lg"
                priority
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Services we offer */}
      <section className="section-pad">
        <Container>
          <Reveal>
            <SectionHeading
              title="Mobile App Development Services **We Offer**"
              description="Our team works closely with you to design and build beautiful iOS, Android, and hybrid mobile application solutions."
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mobileStyleServices.map((service, index) => {
              const Icon =
                serviceIcons[service.id as keyof typeof serviceIcons] ?? Layers;
              return (
                <Reveal key={service.id} delay={index * 0.05}>
                  <article className="pro-card h-full p-6 text-center">
                    <div
                      className={`mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center ${iconColors[service.color]}`}
                    >
                      <Icon className="h-10 w-10" strokeWidth={1.5} aria-hidden />
                    </div>
                    <h3 className="text-lg font-bold">{service.title}</h3>
                    <p className="muted mt-3 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Collaboration models */}
      <section className="section-pad bg-section-alt">
        <Container>
          <Reveal>
            <SectionHeading
              title="Hire **Mobile App Developers**"
              description="Choose How YOU WANT to Collaborate"
            />
          </Reveal>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {collaborationModels.map((model, index) => {
              const Icon =
                collabIcons[model.id as keyof typeof collabIcons] ?? HelpCircle;
              return (
                <Reveal key={model.id} delay={index * 0.05}>
                  <a
                    href="/contact"
                    className="group flex flex-col items-center text-center"
                  >
                    <span
                      className={`flex h-36 w-36 items-center justify-center rounded-[42%_58%_70%_30%/45%_45%_55%_55%] text-white shadow-soft transition group-hover:scale-105 sm:h-40 sm:w-40 ${blobColors[model.color]}`}
                    >
                      <Icon className="h-12 w-12" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="mt-4 max-w-[10rem] text-sm font-semibold sm:text-base">
                      {model.title}
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Full service catalog */}
      <section className="section-pad">
        <Container>
          <Reveal>
            <SectionHeading
              title="Full-stack services with **ethical standards**"
              description="Beyond mobile — web, APIs, design and maintenance with transparent pricing."
            />
          </Reveal>
          <div className="space-y-6">
            {servicesDetailed.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.03}>
                <article
                  id={service.id}
                  className="pro-card scroll-mt-28 p-6 md:p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-purple-600">
                    {service.subtitle}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">{service.title}</h2>
                  <p className="muted mt-3 max-w-3xl text-sm leading-relaxed sm:text-base">
                    {service.description}
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <ul className="space-y-2 text-sm">
                      {service.highlights.map((item) => (
                        <li key={item} className="muted">
                          • {item}
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-2 text-sm">
                      {service.deliverables.map((item) => (
                        <li key={item} className="muted">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="section-pad bg-section-alt">
        <Container>
          <Reveal>
            <SectionHeading
              title="Our Mobile Application **Development Process**"
              description="Ethical Technology strives to optimize the process so your time and investment are used efficiently — with honest timelines at every step."
            />
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.04}>
                <li className="pro-card p-5">
                  <span className="text-sm font-bold text-purple-600">
                    {step.step}
                  </span>
                  <h3 className="mt-2 font-bold">{step.title}</h3>
                  <p className="muted mt-2 text-sm">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Tech */}
      <section className="section-pad">
        <Container>
          <Reveal>
            <SectionHeading title="Mobile App Development **Tools and Technologies**" />
          </Reveal>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {techStack.map((tech) => (
              <li
                key={tech.name}
                className="flex h-20 items-center justify-center rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 text-center text-sm font-semibold"
              >
                {tech.name}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-section-alt">
        <Container className="max-w-3xl">
          <Reveal>
            <SectionHeading title="Frequently Asked **Questions**" />
          </Reveal>
          <Reveal>
            <Accordion items={faqs} />
          </Reveal>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
