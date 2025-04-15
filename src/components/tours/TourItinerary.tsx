
import React from "react";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Clock, Star, MapPin, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface TourStop {
  id: string;
  title: string;
  duration: string;
  description: string;
  imageUrl?: string;
  rating?: number;
  reviewCount?: number;
  includesEntry?: boolean;
}

interface TourItineraryProps {
  stops: TourStop[];
}

const TourItinerary: React.FC<TourItineraryProps> = ({ stops }) => {
  const { t } = useLanguage();
  
  return (
    <div className="space-y-2">
      <p className="text-gray-600 mb-4">
        {t('tourDetails.itineraryDesc')}
      </p>
      
      <Accordion type="single" collapsible className="w-full">
        {stops.map((stop, index) => (
          <AccordionItem key={stop.id} value={stop.id} className="border-b">
            <AccordionTrigger className="hover:no-underline py-4">
              <div className="flex items-start gap-3 text-left">
                <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center flex-shrink-0">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{stop.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{stop.duration}</span>
                    </div>
                    
                    {stop.rating && (
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" />
                        <span>{stop.rating.toFixed(1)}</span>
                        {stop.reviewCount && <span className="text-gray-400 ml-1">({stop.reviewCount})</span>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            
            <AccordionContent className="pt-2 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stop.imageUrl && (
                  <div className="md:col-span-1">
                    <div className="rounded-md overflow-hidden">
                      <AspectRatio ratio={4 / 3}>
                        <img 
                          src={stop.imageUrl} 
                          alt={stop.title} 
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                    </div>
                  </div>
                )}
                
                <div className={stop.imageUrl ? "md:col-span-2" : "md:col-span-3"}>
                  <p className="text-gray-600">{stop.description}</p>
                  
                  {stop.includesEntry && (
                    <div className="flex items-center mt-3 text-green-600">
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      <span className="text-sm">{t('tourDetails.entryIncluded')}</span>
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
