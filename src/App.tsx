import { AboutSection } from "@/components/AboutSection";
import { BadgesSection } from "@/components/BadgesSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FestiveDecorations } from "@/components/FestiveDecorations";
import { Footer } from "@/components/Footer";
import { GlobalReachSection } from "@/components/GlobalReachSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ParticleBackground } from "@/components/ParticleBackground";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function App() {
  return <><ParticleBackground /><FestiveDecorations /><Navbar /><main><HeroSection /><AboutSection /><SkillsSection /><ExperienceSection /><BadgesSection /><ProjectsSection /><GlobalReachSection /><ContactSection /></main><Footer /></>;
}
