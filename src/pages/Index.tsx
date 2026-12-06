import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WorkflowSection from "@/components/WorkflowSection";
import ExperienceSection from "@/components/ExperienceSection";
import VoosSection from "@/components/VoosSection";
import LidarSection from "@/components/LidarSection";
import Mapeamento360Section from "@/components/Mapeamento360Section";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import PublicationsSection from "@/components/PublicationsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <WorkflowSection />
      <ExperienceSection />
      <VoosSection />
      <LidarSection />
      <Mapeamento360Section />
      <ProjectsSection />
      <EducationSection />
      <SkillsSection />
      <PublicationsSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
