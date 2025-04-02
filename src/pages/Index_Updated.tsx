
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecsSection from "@/components/SpecsSection";
import PricingSection from "@/components/PricingSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import TopNav from "@/components/TopNav";

const Index = () => {
  return (
    <div className="min-h-screen">
      <TopNav />
      <HeroSection />
      <FeaturesSection />
      <SpecsSection />
      <PricingSection />
      <ReviewsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
