import NavbarMain from "./components/global/NavbarMain";
import CTA from "./components/main/CTA";
import Footer from "./components/global/Footer";
import OurStrengthSection from "./components/main/Solution";
import ServicesSection from "./components/main/ServiceSection";
import HeroSection from "./components/main/HeroSection";
import IndustriesSection from "./components/main/IndustriesSection";
import TechSlider from "./components/main/TechSlider";
import { pageMetadata } from "./lib/metadata";

export const metadata = pageMetadata(
  "/",
  "IFTECH Solusindo | Solusi Teknologi untuk Bisnis",
  "Mitra teknologi untuk pengembangan website, aplikasi mobile, custom software, dan pengadaan perangkat IT.",
);

export default function Home() {
  return (
    <main className="min-h-screen bg-surface">
      <NavbarMain />

      <HeroSection />

      <TechSlider />

      <ServicesSection />

      <OurStrengthSection />

      <IndustriesSection />
      <CTA />

      <Footer />
    </main>
  );
}
