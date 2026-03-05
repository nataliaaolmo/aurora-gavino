import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import DigitalExperienceSection from "@/components/DigitalExperienceSection";
import DressModelSection from "@/components/DressModelSection";
import BrandAffinitySection from "@/components/BrandAffinitySection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <DigitalExperienceSection />
      <DressModelSection />
      <BrandAffinitySection />
      <ContactSection />
    </main>
  );
};

export default Index;