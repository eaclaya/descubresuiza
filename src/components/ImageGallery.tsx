
import React, { useState } from 'react';
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: string[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showFullscreen, setShowFullscreen] = useState(false);

  const handlePrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (!images || images.length === 0) {
    return (
      <div className="h-64 bg-gray-200 flex items-center justify-center rounded-md">
        <p className="text-gray-500">No hay imágenes disponibles</p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-4 relative">
        <div 
          className="aspect-[16/9] overflow-hidden rounded-lg cursor-pointer"
          onClick={() => setShowFullscreen(true)}
        >
          <img
            src={images[0]}
            alt={`Tour principal`}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>
        
        {images.length > 1 && (
          <div className="grid grid-cols-3 gap-2 mt-2">
            {images.slice(1, 4).map((image, index) => (
              <div 
                key={index} 
                className={cn(
                  "aspect-[4/3] overflow-hidden rounded cursor-pointer",
                  index === 2 && images.length > 4 && "relative"
                )}
                onClick={() => {
                  setCurrentImageIndex(index + 1);
                  setShowFullscreen(true);
                }}
              >
                <img
                  src={image}
                  alt={`Tour thumbnail ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
                {index === 2 && images.length > 4 && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-medium">+{images.length - 4}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={showFullscreen} onOpenChange={setShowFullscreen}>
        <DialogContent className="max-w-5xl bg-black bg-opacity-90 border-gray-800">
          <button 
            className="absolute right-4 top-4 z-10 text-white hover:text-gray-300"
            onClick={() => setShowFullscreen(false)}
          >
            <X className="h-6 w-6" />
          </button>
          
          <div className="relative h-[70vh] flex items-center justify-center">
            <img
              src={images[currentImageIndex]}
              alt={`Tour image ${currentImageIndex + 1}`}
              className="max-h-full max-w-full object-contain"
            />
            
            <button 
              className="absolute left-2 p-1 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70"
              onClick={handlePrevious}
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            
            <button 
              className="absolute right-2 p-1 rounded-full bg-black bg-opacity-50 text-white hover:bg-opacity-70"
              onClick={handleNext}
            >
              <ChevronRight className="h-8 w-8" />
            </button>
          </div>
          
          <div className="text-center text-white mt-2">
            {currentImageIndex + 1} / {images.length}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ImageGallery;
