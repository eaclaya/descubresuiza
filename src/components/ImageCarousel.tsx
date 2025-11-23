
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ImageCarouselProps {
  className?: string;
}

const ImageCarousel = ({ className }: ImageCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  const images = [
    {
      url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/518e23a1-0e57-48c5-86b5-75da53e07e13.png",
      alt: "Matterhorn reflejado en un lago alpino de Suiza",
    },
    {
      url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/a54bde6b-7354-4aa3-aab0-2da71df82eda.png",
      alt: "Bandera suiza ondeando con los Alpes suizos de fondo",
    },
    {
      url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png",
      alt: "Ciudad de Zúrich con la iglesia Grossmünster y el río Limmat",
    },
    {
      url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/11f28c64-ea46-4e75-ac1d-6f1628fd8149.png",
      alt: "Pueblo suizo cubierto de nieve en invierno",
    },
    {
      url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/7b816b98-bd5a-481a-96a8-4ab2dc689acc.png",
      alt: "Castillo a orillas de un lago en los Alpes suizos",
    },
    {
      url: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/e5980464-5641-464f-a41c-a1de107a15d3.png",
      alt: "Valle alpino con cascada y casas tradicionales bajo la luz del sol",
    }
  ];

  useEffect(() => {
    startAutoplay();
    
    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
      }
    };
  }, []);

  const startAutoplay = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
    
    autoplayTimerRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 8000); // Cambiar imagen cada 8 segundos
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
    startAutoplay();
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      (prevIndex + 1) % images.length
    );
    startAutoplay();
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    startAutoplay();
  };

  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      {/* Imágenes */}
      <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/30 z-10" />
            <img
              src={images[currentIndex].url}
              alt={images[currentIndex].alt}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Controles de navegación */}
        <div className="absolute z-20 inset-0 flex items-center justify-between px-4">
          <button
            onClick={handlePrevious}
            className="bg-white/30 hover:bg-white/50 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <button
            onClick={handleNext}
            className="bg-white/30 hover:bg-white/50 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
            aria-label="Imagen siguiente"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        
        {/* Indicadores de posición */}
        <div className="absolute z-20 bottom-4 left-0 right-0 flex justify-center space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                index === currentIndex ? "bg-white" : "bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Ir a la imagen ${index + 1}`}
              aria-current={index === currentIndex ? "true" : "false"}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageCarousel;
