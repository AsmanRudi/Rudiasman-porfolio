import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { GithubSection } from "@/components/sections/GithubSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <FeaturedProjectsSection />
      <ArchitectureSection />
      <WorkflowSection />
      <GithubSection />
      <ContactSection />
    </>
  );
}
