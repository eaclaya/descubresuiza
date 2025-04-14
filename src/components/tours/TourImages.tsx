
import React, { useState, useEffect } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ChevronLeft, ChevronRight, Camera, ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithFallback from "@/components/ImageWithFallback";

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
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Minimum swipe distance
  const minSwipeDistance = 50;

  useEffect(() => {
    // Initialize loading states
    if (images && images.length > 0) {
      setIsLoading(new Array(images.length).fill(true));
    }
  }, [images]);

  const handleImageLoad = (index: number) => {
    setIsLoading(prev => {
      const newState = [...prev];
      newState[index] = false;
      return newState;
    });
  };

  const nextImage = () => {
    setActiveIndex(prev => prev === images.length - 1 ? 0 : prev + 1);
  };

  const prevImage = () => {
    setActiveIndex(prev => prev === 0 ? images.length - 1 : prev - 1);
  };

  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index);
  };

  // Touch event handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      nextImage();
    } else if (isRightSwipe) {
      prevImage();
    }
    
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 6000); // Change every 6 seconds for better user experience

    return () => clearInterval(interval);
  }, []);

  if (!images || images.length === 0) {
    return (
      <div className="bg-gray-200 rounded-xl overflow-hidden w-full shadow-md">
        <AspectRatio ratio={16 / 9}>
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <Camera className="w-16 h-16 text-gray-400" aria-hidden="true" />
          </div>
        </AspectRatio>
      </div>
    );
  }

  return (
    <div className="space-y-4 w-full">
      <div className="relative rounded-xl overflow-hidden shadow-lg group">
        <AspectRatio ratio={16 / 9} className="bg-gray-50">
          <div 
            className="w-full h-full"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full"
              >
                <ImageWithFallback 
                  src={images[activeIndex]} 
                  alt={`${title} - Imagen ${activeIndex + 1} de ${images.length} - Tours privados en Suiza`} 
                  title={`${title} - Descubre este maravilloso destino en Suiza`}
                  onLoad={() => handleImageLoad(activeIndex)} 
                  className="object-cover w-full h-full"
                  fallbackSrc="/placeholder.svg"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </AspectRatio>
        
        {/* Navigation arrows - only show on hover on desktop, always visible on mobile */}
        <button 
          onClick={prevImage} 
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 transition-all opacity-0 group-hover:opacity-100 md:opacity-100 z-10 transform hover:scale-110" 
          aria-label="Imagen anterior"
          title="Ver imagen anterior"
        >
          <ChevronLeft className="w-6 h-6" aria-hidden="true" />
        </button>
        
        <button 
          onClick={nextImage} 
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 transition-all opacity-0 group-hover:opacity-100 md:opacity-100 z-10 transform hover:scale-110" 
          aria-label="Siguiente imagen"
          title="Ver siguiente imagen"
        >
          <ChevronRight className="w-6 h-6" aria-hidden="true" />
        </button>
        
        {/* Image indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10">
          {images.map((_, index) => (
            <button 
              key={index} 
              onClick={() => handleThumbnailClick(index)} 
              className={`w-2.5 h-2.5 rounded-full transition-all ${index === activeIndex ? "bg-white scale-125" : "bg-white/50 hover:bg-white/80"}`} 
              aria-label={`Ir a imagen ${index + 1}`}
              title={`Ver imagen ${index + 1} de ${images.length}`}
            />
          ))}
        </div>
        
        {/* Image counter */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
          {activeIndex + 1} / {images.length}
        </div>
      </div>
      
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2 px-1">
          {images.map((image, index) => (
            <div 
              key={index} 
              className={`rounded-lg overflow-hidden cursor-pointer transition-all ${index === activeIndex ? 'ring-2 ring-red-500 scale-[1.03]' : 'opacity-70 hover:opacity-100'}`} 
              onClick={() => handleThumbnailClick(index)}
            >
              <AspectRatio ratio={16 / 9}>
                <ImageWithFallback
                  src={image} 
                  alt={`${title} - Miniatura ${index + 1} - Tour en Suiza`} 
                  title={`Miniatura ${index + 1}: ${title}`}
                  className="object-cover w-full h-full" 
                  fallbackSrc="/placeholder.svg"
                />
              </AspectRatio>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TourImages;
