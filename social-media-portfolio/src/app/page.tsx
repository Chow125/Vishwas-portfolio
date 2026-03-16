import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ToolsSection from "@/components/sections/ToolsSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import MetricsSection from "@/components/sections/MetricsSection";
import LanguagesSection from "@/components/sections/LanguagesSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ToolsSection />
      <CategoriesSection />
      <MetricsSection />
      <LanguagesSection />
      <ServicesSection />
      <ContactSection />
    </div>
  );
}
