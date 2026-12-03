import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { Process } from "@/components/sections/Process";
import { PdfDownloads } from "@/components/sections/PdfDownloads";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Testimonials } from "@/components/sections/Testimonials";
import { HomeContact } from "@/components/sections/HomeContact";
import { ConsultingPopup } from "@/components/sections/ConsultingPopup";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Process />
      <PdfDownloads />
      <WhyChoose />
      <FeaturedProjects />
      <Testimonials />
      <HomeContact />
      <ConsultingPopup />
    </>
  );
}
