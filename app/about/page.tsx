import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/data/company";
import { team } from "@/data/team";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn the Ethical Technology story, mission, values, and team behind technology built on trust.",
  openGraph: {
    title: `About | ${company.name}`,
    description: company.mission,
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="section-pad bg-section-alt">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                align="left"
                title="Where People & **Technology** Meet"
                description={`Mission: ${company.mission}.`}
                className="mb-4"
              />
              <div className="space-y-4">
                {company.story.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="muted text-base leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-full bg-purple-50 dark:bg-purple-600/10">
                <Image
                  src="/illustrations/hero-banner.svg"
                  alt="Ethical Technology team"
                  fill
                  className="object-contain p-8"
                  sizes="420px"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {company.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.04}>
                <Card className="text-center" hover={false}>
                  <p className="text-3xl font-bold text-purple-600">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="muted mt-2 text-sm">{stat.label}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad">
        <Container>
          <Reveal>
            <SectionHeading
              title="What **ethical** means in practice"
              description="Principles we measure every project against."
            />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {company.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.05}>
                <Card>
                  <h3 className="text-lg font-bold">{value.title}</h3>
                  <p className="muted mt-2 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-section-alt">
        <Container>
          <Reveal>
            <SectionHeading
              title="People behind the **promise**"
              description="Placeholder team cards — replace in data/team.ts when ready."
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.05}>
                <Card className="overflow-hidden p-0 text-center">
                  <div className="relative mx-auto mt-6 h-28 w-28 overflow-hidden rounded-full">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="112px"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold">{member.name}</h3>
                    <p className="mt-1 text-sm text-purple-600">{member.role}</p>
                    <p className="muted mt-3 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
