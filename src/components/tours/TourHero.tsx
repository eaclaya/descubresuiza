
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";

interface TourHeroProps {
  title: string;
  subtitle?: string;
  bgImageUrl: string;
}

export const TourHero = ({
  title,
  subtitle,
  bgImageUrl
}: TourHeroProps) => {
  const { t, getLocalizedPath } = useLanguage();
  
  const scrollToTours = () => {
    const toursSection = document.getElementById('tours-section');
    if (toursSection) {
      toursSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative h-[60vh] bg-gradient-to-r from-red-600 to-red-700 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img src={bgImageUrl} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      <div className="container mx-auto px-4 h-full flex items-center relative z-10">
        <motion.div className="max-w-3xl" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5
        }}>
          <motion.h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5,
            delay: 0.1
          }}>
            {title}
          </motion.h1>
          {subtitle && <motion.p className="text-xl md:text-2xl opacity-90 mb-8" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5,
            delay: 0.2
          }}>
            {subtitle}
          </motion.p>}
          <motion.div className="flex flex-wrap gap-4" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5,
            delay: 0.3
          }}>
            <Button size="lg" className="bg-white text-black border-white mr-4 hover:bg-red-50" asChild>
              <Link to={getLocalizedPath("/tours")}>{t('tours.viewAll')}</Link>
            </Button>
            <Button 
              size="lg" 
              variant="swissOutline" 
              className="border-white bg-white text-black hover:bg-red-500 hover:text-white active:bg-red-500 active:text-white"
              asChild
            >
              <Link to={getLocalizedPath("/tours/personalizado")}>{t('tours.customTour')}</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <motion.div initial={{
          opacity: 0,
          y: -10
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          delay: 0.6
        }}>
          <Button onClick={scrollToTours} variant="ghost" size="lg" className="rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm p-2">
            <ChevronDown className="h-8 w-8" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
