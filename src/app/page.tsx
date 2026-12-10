import HeroSection from '@/components/HeroSection';
import HomeLeadCapture from '@/components/HomeLeadCapture';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import IndustrySolutionsSection from '@/components/IndustrySolutionsSection';
import TechStackSection from '@/components/TechStackSection';
import ProcessSection from '@/components/ProcessSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import HomeFaqSection from '@/components/HomeFaqSection';
import BrandsSection from '@/components/BrandsSection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <HomeLeadCapture />
      <ServicesSection />
      <ProjectsSection />
      <IndustrySolutionsSection />
      <TechStackSection />
      <ProcessSection />
      <TestimonialsSection />
      <HomeFaqSection />
      <BrandsSection />
    </div>
  );
}
