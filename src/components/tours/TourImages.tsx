
import React, { useState } from "react";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselPrevious, 
  CarouselNext 
} from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ImageIcon, Maximize2 } from "lucide-react";

interface TourImagesProps {
  images: string[];
  title: string;
}

const TourImages: React.FC<TourImagesProps> = ({ images, title }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg aspect-video bg-gray-200">
        <ImageIcon className="h-12 w-12 text-gray-400" />
      </div>
    );
  }

  const handleSelectThumbnail = (img: string, index: number) => {
    setSelectedIndex(index);
  };

  const handleOpenFullscreen = (img: string) => {
    setSelectedImage(img);
  };

  const handlePrevious = () => {
    setSelectedIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-lg mb-4">
        <AspectRatio ratio={16/9} className="relative group">
          <img 
            src={images[selectedIndex]} 
            alt={`${title} - Imagen principal`} 
            className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
          <div 
            className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity cursor-pointer"
            onClick={() => handleOpenFullscreen(images[selectedIndex])}
          >
            <Button size="icon" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="h-5 w-5" />
            </Button>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white/90 rounded-full shadow-md opacity-70 hover:opacity-100"
            onClick={handlePrevious}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left h-5 w-5"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white/90 rounded-full shadow-md opacity-70 hover:opacity-100"
            onClick={handleNext}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-5 w-5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Button>
        </AspectRatio>
      </div>
      
      <div className="flex mt-4 gap-2 overflow-x-auto pb-2 px-1 no-scrollbar">
        {images.map((img, index) => (
          <div 
            key={index}
            className={`relative h-16 w-24 flex-shrink-0 cursor-pointer rounded-md overflow-hidden border-2 transition-all ${selectedIndex === index ? 'border-red-500 scale-105 shadow-md' : 'border-transparent hover:border-red-300'}`}
            onClick={() => handleSelectThumbnail(img, index)}
          >
            <img 
              src={img} 
              alt={`${title} miniatura ${index + 1}`}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-5xl w-full p-1 bg-transparent border-none">
          <div className="relative bg-black/90 p-2 rounded-lg">
            <img 
              src={selectedImage || ""} 
              alt={`${title} - Vista ampliada`}
              className="w-full h-full object-contain max-h-[80vh]"
            />
            <Button 
              variant="ghost" 
              size="icon"
              className="absolute top-2 right-2 bg-white/70 hover:bg-white/90 rounded-full"
              onClick={() => setSelectedImage(null)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-5 w-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TourImages;
