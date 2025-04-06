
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

  if (!images || images.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg aspect-video bg-gray-200">
        <ImageIcon className="h-12 w-12 text-gray-400" />
      </div>
    );
  }

  return (
    <div className="relative">
      <Carousel className="w-full">
        <CarouselContent>
          {images.map((img, index) => (
            <CarouselItem key={index}>
              <div className="overflow-hidden rounded-lg">
                <AspectRatio ratio={16/9} className="relative group">
                  <img 
                    src={img} 
                    alt={`${title} - Imagen ${index + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  />
                  <div 
                    className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity cursor-pointer"
                    onClick={() => setSelectedImage(img)}
                  >
                    <Button size="icon" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="h-5 w-5" />
                    </Button>
                  </div>
                </AspectRatio>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>
      
      <div className="flex mt-4 gap-2 overflow-x-auto pb-2">
        {images.map((img, index) => (
          <img 
            key={index}
            src={img} 
            alt={`${title} thumbnail ${index + 1}`}
            className="h-16 w-24 rounded-md object-cover cursor-pointer hover:ring-2 hover:ring-red-500"
            onClick={() => setSelectedImage(img)}
          />
        ))}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-4xl w-full p-0 bg-transparent border-none">
          <img 
            src={selectedImage || ""} 
            alt={`${title} - Vista ampliada`}
            className="w-full h-full object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TourImages;
