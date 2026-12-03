import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <PageTransition>
        <main className="flex-1 pt-[80px]">{children}</main>
        <Footer />
      </PageTransition>
      <ScrollToTop />
    </>
  );
}
