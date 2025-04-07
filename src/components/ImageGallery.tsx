
import React, { useState } from 'react';
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: string[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = (index: number) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const nextImage = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      prevImage();
    } else if (e.key === 'ArrowRight') {
      nextImage();
    }
  };

  return (
    <div className="space-y-2">
      <div className="relative overflow-hidden rounded-lg aspect-[16/9]">
        <img
          src={images[0]}
          alt="Tour main image"
          className="w-full h-full object-cover cursor-pointer"
          onClick={() => handleOpen(0)}
        />
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        {images.slice(1, 5).map((image, index) => (
          <div
            key={index}
            className="aspect-square rounded-md overflow-hidden cursor-pointer"
            onClick={() => handleOpen(index + 1)}
          >
            <img 
              src={image} 
              alt={`Tour image ${index + 2}`}
              className="w-full h-full object-cover hover:opacity-90 transition-opacity"
            />
          </div>
        ))}
      </div>
      
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent 
          className="max-w-5xl h-[80vh] flex items-center justify-center p-0 bg-black border-none" 
          onKeyDown={handleKeyDown}
          onInteractOutside={() => setIsOpen(false)}
        >
          <button 
            onClick={() => setIsOpen(false)} 
            className="absolute top-4 right-4 z-10 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          
          <div className="relative w-full h-full flex items-center justify-center">
            <img 
              src={images[activeIndex]} 
              alt={`Tour image ${activeIndex + 1}`}
              className="max-h-full max-w-full object-contain"
            />
            
            <button 
              onClick={(e) => { e.stopPropagation(); prevImage(); }} 
              className="absolute left-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            <button 
              onClick={(e) => { e.stopPropagation(); nextImage(); }} 
              className="absolute right-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              {activeIndex + 1} / {images.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ImageGallery;
