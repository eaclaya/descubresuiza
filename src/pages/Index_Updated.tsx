
import { Helmet } from "react-helmet-async";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import ClimateFeaturesSection from "@/components/ClimateFeaturesSection";

const Index_Updated = () => {
  return (
    <>
      <Helmet>
        <title>Descubre Suiza | Tours y Experiencias Auténticas</title>
        <meta 
          name="description" 
          content="Descubre Suiza te ofrece tours guiados, experiencias auténticas y servicios de calidad para explorar Suiza de manera única y personalizada." 
        />
      </Helmet>

      <main>
        <HeroSection />
        <FeaturesSection />
        <ClimateFeaturesSection />
        <ReviewsSection />
        <CTASection />
      </main>
    </>
  );
};

export default Index_Updated;
