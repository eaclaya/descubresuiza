
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";

const CTASection = () => {
  const { t, getLocalizedPath } = useLanguage();
  
  return (
    <section className="py-20 bg-red-600 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          {t('services.cta.title')}
        </h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          {t('services.cta.description')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            variant="default" 
            className="bg-white text-red-600 hover:bg-gray-100"
            asChild
          >
            <Link to={getLocalizedPath("/contacto")}>{t('services.cta.contactNow')}</Link>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-white hover:bg-white/10"
            asChild
          >
            <Link to={getLocalizedPath("/tours")}>{t('services.cta.viewTours')}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
