import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FleetSection } from "@/components/sections/FleetSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { QuoteAndJoinSection } from "@/components/sections/QuoteAndJoinSection";

export default function Home() {
  return (
    <div id="home" className="bg-slate-950 text-slate-50">
      <HeroSection />
      <ServicesSection />
      <FleetSection />
      <AboutSection />
      <QuoteAndJoinSection />
    </div>
  );
}
