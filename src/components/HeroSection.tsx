
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ChevronDown, Calendar, Route } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const HeroSection = () => {
  const { t, getLocalizedPath } = useLanguage();
  
  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative h-screen bg-cover bg-center" style={{ 
      backgroundImage: `url('/lovable-uploads/0f4dceda-9983-4ae8-9c5e-a1aafa7ede1e.jpg')` 
    }}>
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
      
      <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-block bg-red-600 text-white px-3 py-1 text-sm font-medium rounded-full mb-4">
            {t('hero.experience')}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            {t('hero.title') || "Descubre Suiza con guías locales expertos"}
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl">
            {t('hero.subtitle') || "Tours privados personalizados para descubrir la auténtica Suiza. Traslados, guías en español y experiencias exclusivas."}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-red-600 hover:bg-red-700" asChild>
              <Link to={getLocalizedPath("/tours")}>{t('hero.bookTour')}</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black" onClick={scrollToFeatures}>
              {t('hero.discoverMore')}
            </Button>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-0 right-0 flex justify-center">
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={scrollToFeatures}
          className="bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur-sm text-white transition-colors"
          aria-label={t('misc.scrollDown') || "Bajar"}
        >
          <ChevronDown />
        </motion.button>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full">
        <svg className="w-full text-white" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,96L80,80C160,64,320,32,480,32C640,32,800,64,960,69.3C1120,75,1280,53,1360,42.7L1440,32L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
