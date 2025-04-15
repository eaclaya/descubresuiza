
import { motion } from "framer-motion";

interface TourHeroProps {
  title: string;
  subtitle: string;
  bgImageUrl: string;
}

export const TourHero = ({ title, subtitle, bgImageUrl }: TourHeroProps) => {
  return (
    <div className="relative bg-gradient-to-r from-red-800 to-red-600 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImageUrl} 
          alt="Tours en Suiza"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30"></div>
      </div>
      
      <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full mb-4">
              EXPERIENCIAS EXCLUSIVAS
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
            <p className="text-xl text-white/90 max-w-2xl">{subtitle}</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-white font-medium">8+ Tours</span>
            </div>
            <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-white font-medium">Guías locales expertos</span>
            </div>
            <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <span className="text-white font-medium">4.8/5 Calificación</span>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </div>
  );
};
