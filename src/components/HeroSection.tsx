
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection = () => {
  const scrollToContent = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Full-screen background image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
        style={{ 
          backgroundImage: `url("/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png")`,
          backgroundPosition: "center" 
        }}
      >
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Animated overlay gradient */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-red-900/40 to-transparent z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col justify-center items-center text-center text-white">
        <motion.h1 
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 max-w-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Descubre Suiza
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl mb-8 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          15+ años creando experiencias únicas en los Alpes Suizos
        </motion.p>
        
        <motion.div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <Link to="/tours">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-md flex items-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl">
              Ver Tours <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Button 
            variant="outline" 
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white px-8 py-6 text-lg rounded-md transition-all duration-300"
            onClick={scrollToContent}
          >
            Saber Más
          </Button>
        </motion.div>
        
        {/* TripAdvisor Badge */}
        <motion.div 
          className="absolute bottom-36 sm:bottom-32 right-4 sm:right-12 bg-white text-gray-800 rounded-lg shadow-lg p-3 flex items-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-green-600 mr-2" fill="currentColor">
            <path d="M12.006 14.793c-1.472 0-2.668-1.195-2.668-2.668s1.196-2.668 2.668-2.668c1.473 0 2.669 1.195 2.669 2.668s-1.196 2.668-2.669 2.668zm0-7.735c-2.788 0-5.067 2.279-5.067 5.067s2.279 5.066 5.067 5.066c2.789 0 5.067-2.277 5.067-5.066s-2.278-5.067-5.067-5.067zm8.87 6.917c-1.703-1.703-1.703-4.454 0-6.156-1.704 1.703-4.454 1.703-6.157 0 1.703 1.703 1.703 4.454 0 6.156 1.703-1.703 4.454-1.703 6.157 0zm-17.74 0c1.703-1.703 4.453-1.703 6.156 0-1.703-1.703-1.703-4.454 0-6.156-1.703 1.703-4.453 1.703-6.156 0 1.703 1.703 1.703 4.454 0 6.156zm13.598-10.39C14.592 1.343 12.35 0 9.996 0c2.355 1.343 3.698 3.584 3.698 6.196-1.343-2.354-3.584-3.698-6.196-3.698 2.355 1.343 3.698 3.584 3.698 6.196 0 3.371-2.236 6.174-5.396 6.957 1.322.74 2.852 1.169 4.475 1.169 5.13 0 9.292-4.162 9.292-9.292 0-2.12-.761-4.039-1.935-5.552zM12 21.953c-5.527 0-10.02-4.493-10.02-10.02 0-2.25.756-4.32 2.019-5.992-2.945 1.747-4.94 4.876-5.008 8.478C-1.09 20.635 4.506 24.09 10.724 24c3.932-.058 7.298-2.908 8.855-6.952-1.908 3.017-5.263 4.905-8.969 4.905z"/>
          </svg>
          <div>
            <div className="font-semibold text-sm">5.0/5</div>
            <div className="text-xs text-gray-600">TripAdvisor</div>
          </div>
        </motion.div>
        
        {/* Bottom scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1, ease: "easeOut" }}
          onClick={scrollToContent}
          whileHover={{ y: 5 }}
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut"
          }}
        >
          <span className="text-sm mb-2">Descubre Más</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
