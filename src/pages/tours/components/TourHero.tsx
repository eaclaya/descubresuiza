
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface TourHeroProps {
  title: string;
  subtitle: string;
  bgImageUrl: string;
}

export const TourHero = ({ title, subtitle, bgImageUrl }: TourHeroProps) => {
  return (
    <section className="relative h-[60vh] bg-gradient-to-r from-red-600 to-red-700 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img 
          src={bgImageUrl} 
          alt="Suiza panorámica" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      <div className="container mx-auto px-4 h-full flex items-center relative z-10">
        <motion.div 
          className="max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {title}
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl opacity-90 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 shadow-lg">
              <Link to="#tours-section" className="flex items-center">
                Ver todos los tours
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-700 hover:border-red-700">
              <Link to="/contacto" className="flex items-center">
                Solicitar tour personalizado
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
