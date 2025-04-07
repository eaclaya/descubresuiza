
import { useState, useEffect } from 'react';
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface TourImagesProps {
  images: string[];
  title: string;
}

const TourImages = ({ images, title }: TourImagesProps) => {
  const [mainImage, setMainImage] = useState<string>(images[0] || '');
  const [isOpen, setIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  useEffect(() => {
    // Update main image when images prop changes
    if (images.length > 0 && !images.includes(mainImage)) {
      setMainImage(images[0]);
    }
  }, [images, mainImage]);
  
  const handleThumbnailClick = (image: string, index: number) => {
    setMainImage(image);
  };
  
  const handleMainImageClick = () => {
    const index = images.indexOf(mainImage);
    setCurrentImageIndex(index >= 0 ? index : 0);
    setIsOpen(true);
  };
  
  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  
  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      handlePrevious();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };
  
  return (
    <div>
      <div className="relative">
        <img 
          src={mainImage} 
          alt={title} 
          className="w-full h-[400px] object-cover rounded-lg cursor-pointer" 
          onClick={handleMainImageClick}
        />
        <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-2 py-1 rounded">
          {images.indexOf(mainImage) + 1} / {images.length}
        </div>
      </div>
      
      <div className="grid grid-cols-5 gap-2 mt-2">
        {images.slice(0, 5).map((image, index) => (
          <div 
            key={index}
            className={cn(
              "h-20 cursor-pointer rounded-md overflow-hidden",
              mainImage === image && "ring-2 ring-red-500"
            )}
            onClick={() => handleThumbnailClick(image, index)}
          >
            <img 
              src={image} 
              alt={`${title} - Imagen ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent 
          className="max-w-5xl h-[80vh] flex items-center justify-center p-0 bg-black border-none" 
          onKeyDown={handleKeyDown}
          onInteractOutside={() => setIsOpen(false)} // Se agregó para mejorar la experiencia de cerrar el modal
        >
          <button 
            onClick={() => setIsOpen(false)} 
            className="absolute top-4 right-4 z-10 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          
          <div className="relative w-full h-full flex items-center justify-center">
            <img 
              src={images[currentImageIndex]} 
              alt={`${title} - Imagen ${currentImageIndex + 1}`}
              className="max-h-full max-w-full object-contain"
            />
            
            <button 
              onClick={(e) => { e.stopPropagation(); handlePrevious(); }} 
              className="absolute left-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            <button 
              onClick={(e) => { e.stopPropagation(); handleNext(); }} 
              className="absolute right-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              {currentImageIndex + 1} / {images.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TourImages;
