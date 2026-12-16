// Ancienne landing page (variante A du test). Copie figée de la branche main au 2025-11-19.
// Ne pas modifier pendant le test A/B.

import Header from '@/legacy/components/Header';
import Hero from '@/legacy/components/Hero';
import PresentationSection from '@/legacy/components/PresentationSection';
import PergolasSlider from '@/legacy/components/PergolasSlider';
import FeaturesSection from '@/legacy/components/FeaturesSection';
import CompanySection from '@/legacy/components/CompanySection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactForm from '@/legacy/components/ContactForm';
import Footer from '@/components/Footer';

const LegacyIndex = () => {
  return (
    <div className="min-h-screen">
      {/* Hero section with header integrated */}
      <div className="relative min-h-screen">
        {/* Background image for both header and hero */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.15]" style={{
          backgroundImage: `url(/lovable-uploads/7846f98d-2713-4494-9578-18e49b6fb101.png)`
        }} />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/95 to-background/97" />
        
        {/* Header and Hero content */}
        <div className="relative z-10">
          <Header />
          <Hero />
        </div>
      </div>
      <div>
        <PresentationSection />
        <PergolasSlider />
        <FeaturesSection />
        <CompanySection />
        <TestimonialsSection />
        <ContactForm />
        <Footer />
      </div>
    </div>
  );
};

export default LegacyIndex;
