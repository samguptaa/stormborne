import { Hero } from '@/components/Hero';
import { LogoMarquee } from '@/components/LogoMarquee';
import { ServiceGrid } from '@/components/ServiceGrid';
import { WorkPreview } from '@/components/WorkPreview';
import { ProcessSection } from '@/components/ProcessSection';
import { Testimonials } from '@/components/Testimonials';
import { ProjectEstimator } from '@/components/ProjectEstimator';
import { Principles } from '@/components/Principles';
import { FAQ } from '@/components/FAQ';
import { ContactCTA } from '@/components/ContactCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <ServiceGrid />
      <WorkPreview />
      <ProcessSection />
      <ProjectEstimator />
      <Testimonials />
      <Principles />
      <FAQ />
      <ContactCTA />
    </>
  );
}
