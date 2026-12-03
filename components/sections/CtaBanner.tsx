import { company } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBanner() {
  return (
    <section className="section-pad pt-0">
      <Container>
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-r from-[#7C3AED] via-[#3B82F6] to-[#22D3EE] p-px">
            <div className="rounded-[23px] bg-[var(--card-solid)] px-6 py-12 text-center sm:px-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Don’t Hesitate to Contact us{" "}
              <span className="bg-gradient-to-r from-[#BB9AFF] via-[#ADC6FF] to-[#22D3EE] bg-clip-text text-transparent">
                for any Information.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              We’d love to discuss your ideas and look forward to bringing them
              to life — with transparent pricing and honest timelines.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/contact" variant="gradient" size="lg">
                Contact us
              </Button>
              <Button href={`mailto:${company.email}`} variant="secondary" size="lg">
                Email {company.email}
              </Button>
            </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
