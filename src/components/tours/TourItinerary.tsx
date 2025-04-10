
import React from "react";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Clock, Star, MapPin, CheckCircle2 } from "lucide-react";

export interface TourStop {
  day: number;
  title: string;
  description: string;
  image?: string;
  imageUrl?: string; // Added to support both image and imageUrl formats
  duration?: string;
  rating?: number;
  reviewCount?: number;
  includesEntry?: boolean;
}

export interface TourItineraryProps {
  stops?: TourStop[];
  itinerary?: { 
    day: number; 
    title: string; 
    description: string; 
    image: string;
  }[];
}

const TourItinerary: React.FC<TourItineraryProps> = ({ stops, itinerary }) => {
  // Use stops if provided, otherwise use itinerary
  const itineraryItems = stops || itinerary || [];
  
  return (
    <div className="space-y-2">
      <p className="text-gray-600 mb-4">
        Descubre todos los lugares que visitarás en este emocionante tour:
      </p>
      
      <Accordion type="single" collapsible className="w-full">
        {itineraryItems.map((item, index) => (
          <AccordionItem key={`day-${item.day || index}`} value={`day-${item.day || index}`} className="border-b">
            <AccordionTrigger className="hover:no-underline py-4">
              <div className="flex items-start gap-3 text-left">
                <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center flex-shrink-0">
                  {item.day || index + 1}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{item.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                    {item.duration && (
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{item.duration}</span>
                      </div>
                    )}
                    
                    {item.rating && (
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" />
                        <span>{item.rating.toFixed(1)}</span>
                        {item.reviewCount && <span className="text-gray-400 ml-1">({item.reviewCount})</span>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            
            <AccordionContent className="pt-2 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(item.image || item.imageUrl) && (
                  <div className="md:col-span-1">
                    <div className="rounded-md overflow-hidden">
                      <AspectRatio ratio={4 / 3}>
                        <img 
                          src={item.image || item.imageUrl} 
                          alt={item.title} 
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                    </div>
                  </div>
                )}
                
                <div className={(item.image || item.imageUrl) ? "md:col-span-2" : "md:col-span-3"}>
                  <p className="text-gray-600">{item.description}</p>
                  
                  {item.includesEntry && (
                    <div className="flex items-center mt-3 text-green-600">
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      <span className="text-sm">Entrada incluida</span>
                    </div>
                  )}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default TourItinerary;
