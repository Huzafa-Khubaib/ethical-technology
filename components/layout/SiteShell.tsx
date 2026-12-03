import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MotionRoot />
      <Navbar />
      <PageTransition>
        <main className="flex-1 pt-24">{children}</main>
        <Footer />
      </PageTransition>
      <ScrollToTop />
    </>
  );
}
