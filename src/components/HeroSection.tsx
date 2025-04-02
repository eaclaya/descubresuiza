
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full">
      {/* Full-screen background image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
        style={{ 
          backgroundImage: `url(${"/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png"})`,
          backgroundPosition: "center" 
        }}
      >
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col justify-center items-center text-center text-white">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 max-w-5xl">
          Descubre Suiza
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl">
          15+ años creando experiencias únicas en los Alpes Suizos
        </p>
        
        <Link to="/tours">
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-md flex items-center gap-2 transition-all duration-300">
            Ver Tours <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
        
        {/* Bottom scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-sm mb-2">Descubre Más</span>
          <ChevronDown className="w-6 h-6" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
