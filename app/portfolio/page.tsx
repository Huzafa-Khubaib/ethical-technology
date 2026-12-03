import type { Metadata } from "next";
import { company } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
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
          <SectionHeading
            title="A glimpse of what we have delivered to our **amazing customers.**"
            description="Placeholder projects for now — share the list you want added and we’ll plug them into data/projects.ts."
          />
          <PortfolioShowcase />
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
