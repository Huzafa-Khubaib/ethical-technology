import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { PdfDownloads } from "@/components/sections/PdfDownloads";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HomeContact } from "@/components/sections/HomeContact";
import { ConsultingPopup } from "@/components/sections/ConsultingPopup";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <PdfDownloads />
      <WhyChoose />
      <FeaturedProjects />
      <HomeContact />
      <ConsultingPopup />
    </>
  );
}
