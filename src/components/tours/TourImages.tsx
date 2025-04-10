
import React, { useState, useEffect } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ChevronLeft, ChevronRight, Camera, ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TourImagesProps {
  images: string[];
  title: string;
}

const TourImages: React.FC<TourImagesProps> = ({
  images,
  title
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState<boolean[]>([]);
  
  // Imagen por defecto en caso de error
  const defaultImage = "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png";
  
  // Asegurarse de que siempre hay imágenes
  const validImages = images && images.length > 0 
    ? images 
    : [defaultImage];

  useEffect(() => {
    // Inicializar el estado de carga para cada imagen
    if (validImages.length > 0) {
      setIsLoading(new Array(validImages.length).fill(true));
    }
  }, [validImages]);

  const handleImageLoad = (index: number) => {
    setIsLoading(prev => {
      const newState = [...prev];
      newState[index] = false;
      return newState;
    });
  };
  
  const handleImageError = (index: number) => {
    // Si una imagen falla, reemplazarla por la imagen por defecto
    validImages[index] = defaultImage;
    handleImageLoad(index);
  };

  const nextImage = () => {
    setActiveIndex(prev => prev === validImages.length - 1 ? 0 : prev + 1);
  };

  const prevImage = () => {
    setActiveIndex(prev => prev === 0 ? validImages.length - 1 : prev - 1);
  };

  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index);
  };

  // Configurar autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000); // Cambia imagen cada 5 segundos

    return () => clearInterval(interval);
  }, []);

  return <div className="space-y-2 w-full">
      <div className="relative rounded-xl overflow-hidden shadow-lg">
        <AspectRatio ratio={16 / 9} className="bg-gray-100">
          <AnimatePresence mode="wait">
            <motion.img 
              key={activeIndex} 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              transition={{ duration: 0.5 }} 
              src={validImages[activeIndex]} 
              alt={`${title} - Imagen ${activeIndex + 1} - Tours privados en Suiza`} 
              title={`${title} - Descubre este maravilloso destino en Suiza`}
              onLoad={() => handleImageLoad(activeIndex)} 
              onError={() => handleImageError(activeIndex)}
              className="object-cover w-full h-full" 
            />
          </AnimatePresence>

          {isLoading[activeIndex] && <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="animate-pulse">
                <ImageIcon className="h-10 w-10 text-gray-400" aria-hidden="true" />
              </div>
            </div>}
        </AspectRatio>
        
        {validImages.length > 1 && (
          <>
            <button 
              onClick={prevImage} 
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 transition-colors z-10" 
              aria-label="Imagen anterior"
              title="Ver imagen anterior"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            
            <button 
              onClick={nextImage} 
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 transition-colors z-10" 
              aria-label="Siguiente imagen"
              title="Ver siguiente imagen"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
            
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
              {validImages.map((_, index) => (
                <button 
                  key={index} 
                  onClick={() => handleThumbnailClick(index)} 
                  className={`w-2.5 h-2.5 rounded-full transition-all ${index === activeIndex ? "bg-white scale-125" : "bg-white/50 hover:bg-white/80"}`} 
                  aria-label={`Ir a imagen ${index + 1}`}
                  title={`Ver imagen ${index + 1} de ${validImages.length}`}
                />
              ))}
            </div>
          </>
        )}
        
        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full">
          {activeIndex + 1} / {validImages.length}
        </div>
      </div>
      
      {validImages.length > 1 && <div className="grid grid-cols-5 gap-2">
          {validImages.map((image, index) => (
            <div 
              key={index} 
              className={`rounded-md overflow-hidden cursor-pointer transition-all ${index === activeIndex ? 'ring-2 ring-red-500 scale-[1.02]' : 'opacity-70 hover:opacity-100'}`} 
              onClick={() => handleThumbnailClick(index)}
            >
              <AspectRatio ratio={16 / 9}>
                <img 
                  src={image} 
                  alt={`${title} - Miniatura ${index + 1} - Tour en Suiza`} 
                  title={`Miniatura ${index + 1}: ${title}`}
                  className="object-cover w-full h-full"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = defaultImage;
                  }}
                />
              </AspectRatio>
            </div>
          ))}
        </div>}
    </div>;
};

export default TourImages;
