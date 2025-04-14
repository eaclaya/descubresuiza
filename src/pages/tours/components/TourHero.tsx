
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface TourHeroProps {
  title: string;
  subtitle: string;
  bgImageUrl: string;
}

export const TourHero = ({ title, subtitle, bgImageUrl }: TourHeroProps) => {
  return (
    <section className="relative h-[70vh] md:h-[80vh] bg-gradient-to-r from-red-600 to-red-700 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={bgImageUrl} 
          alt="Suiza panorámica" 
          className="w-full h-full object-cover"
          style={{ opacity: 0.4 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 h-full flex items-center relative z-10">
        <motion.div 
          className="max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-block bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-6"
          >
            <div className="flex items-center text-white/90 font-medium">
              <MapPin className="h-4 w-4 mr-1" />
              <span>Descubre los mejores destinos de Suiza</span>
            </div>
          </motion.div>

          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {title}
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {subtitle}
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-white text-red-600 hover:bg-gray-100 shadow-lg text-base font-semibold"
            >
              <Link to="#tours-section" className="flex items-center">
                Ver todos los tours
              </Link>
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white/20 hover:border-white text-base font-semibold"
            >
              <Link to="/contacto" className="flex items-center">
                Solicitar tour personalizado
              </Link>
            </Button>
          </motion.div>
          
          <motion.div 
            className="mt-8 flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="flex -space-x-3">
              <img src="/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg" alt="Cliente satisfecho" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
              <img src="/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg" alt="Cliente satisfecho" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
              <img src="/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg" alt="Cliente satisfecho" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
            </div>
            <div className="text-sm">
              <span className="font-semibold">Más de 1,000 clientes satisfechos</span>
              <div className="flex items-center">
                <div className="flex">
                  {Array(5).fill(0).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="ml-2">4.9/5 en 250+ reseñas</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"
        initial={{ y: 16 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      />
    </section>
  );
};
