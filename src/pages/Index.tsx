
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecsSection from "@/components/SpecsSection";
import PricingSection from "@/components/PricingSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FleetSection from "@/components/FleetSection";
import SwissProgressBar from "@/components/SwissProgressBar";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Tours Privados en Suiza | Guías Locales | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Tours privados en Suiza ✓ Guías locales expertos ✓ Alpes Suizos, Zúrich, Interlaken, Grindelwald ✓ Tours personalizados ✓ Experiencias únicas" 
        />
      </Helmet>
      
      <Header isHomePage={true} forceWhite={false} />
      
      <main>
        <HeroSection />
        <div id="features">
          <FeaturesSection />
        </div>
        <FleetSection />
        <SpecsSection />
        <PricingSection />
        <ReviewsSection />
        <CTASection />
      </main>
      <Footer />
      <SwissProgressBar />
    </div>
  );
};

export default Index;
