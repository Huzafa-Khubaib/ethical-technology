import { company } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBanner() {
  return (
    <section className="section-pad pt-0">
      <Container>
        <Reveal>
          <div className="rounded-2xl bg-purple-600 px-6 py-12 text-center text-white sm:px-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Don’t Hesitate to Contact us{" "}
              <span className="text-purple-100">for any Information.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-purple-100 sm:text-base">
              We’d love to discuss your ideas and look forward to bringing them
              to life — with transparent pricing and honest timelines.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/contact"
                variant="secondary"
                size="lg"
                className="border-white bg-white text-purple-700 hover:bg-purple-50"
              >
                Contact us
              </Button>
              <Button
                href={`mailto:${company.email}`}
                variant="outline"
                size="lg"
                className="border-white/40 text-white hover:border-white hover:text-white"
              >
                Email {company.email}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
