
import React, { useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ChevronLeft, ChevronRight, Camera } from "lucide-react";

interface TourImagesProps {
  images: string[];
  title: string;
}

const TourImages: React.FC<TourImagesProps> = ({ images, title }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextImage = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index);
  };

  if (!images || images.length === 0) {
    return (
      <div className="bg-gray-200 rounded-lg overflow-hidden">
        <AspectRatio ratio={16 / 9}>
          <div className="w-full h-full flex items-center justify-center">
            <Camera className="w-12 h-12 text-gray-400" />
          </div>
        </AspectRatio>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="relative rounded-lg overflow-hidden">
        <AspectRatio ratio={16 / 9}>
          <img
            src={images[activeIndex]}
            alt={`${title} - Imagen ${activeIndex + 1}`}
            className="object-cover w-full h-full"
          />
        </AspectRatio>
        
        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 transition-colors"
          aria-label="Imagen anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 transition-colors"
          aria-label="Siguiente imagen"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        
        <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
          {activeIndex + 1} / {images.length}
        </div>
      </div>
      
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((image, index) => (
            <div 
              key={index} 
              className={`rounded-md overflow-hidden cursor-pointer ${index === activeIndex ? 'ring-2 ring-red-500' : 'opacity-70'}`}
              onClick={() => handleThumbnailClick(index)}
            >
              <AspectRatio ratio={16 / 9}>
                <img 
                  src={image} 
                  alt={`${title} - Miniatura ${index + 1}`} 
                  className="object-cover w-full h-full"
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
