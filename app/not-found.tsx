import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="section-pad bg-section-alt">
      <Container className="mx-auto max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
          404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="muted mt-4 text-base leading-relaxed">
          That page doesn’t exist — or it moved. Let’s get you back to something
          useful.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">Back home</Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
