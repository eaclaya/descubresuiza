
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { MapPin, Clock, Users, Star, ChevronRight } from "lucide-react";
import { Tour, TourPlans } from "../ToursPage";
import ImageWithFallback from "@/components/ImageWithFallback";

interface TourCardProps {
  tour: Tour;
  pricing?: {
    group: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
  variants?: any;
}

export const TourCard = ({ tour, pricing, variants }: TourCardProps) => {
  return (
    <motion.div
      variants={variants}
      className="group h-full"
    >
      <Card className="overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
        <Link to={`/tours/${tour.id}`} className="relative">
          <AspectRatio ratio={16 / 9} className="overflow-hidden">
            <ImageWithFallback 
              src={tour.images && tour.images.length >= 1 ? tour.images[0] : 
                   tour.image_url || "/placeholder.svg"}
              alt={`Tour de ${tour.title}`}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              fallbackSrc="/placeholder.svg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </AspectRatio>
          
          <div className="absolute top-3 left-3 flex gap-2">
            {tour.type && (
              <Badge className={`
                ${tour.type === 'grupal' ? 'bg-blue-600' : 'bg-red-600'} 
                text-white hover:${tour.type === 'grupal' ? 'bg-blue-700' : 'bg-red-700'}
              `}>
                {tour.type === 'grupal' ? 'Grupal' : 'Privado'}
              </Badge>
            )}
          </div>
          
          {tour.rating && (
            <div className="absolute bottom-3 right-3">
              <Badge className="bg-amber-500 text-white flex items-center gap-1 shadow-sm">
                <Star className="h-3 w-3 fill-white" />
                <span>{tour.rating}</span>
                <span className="text-xs">({tour.reviewsCount || 0})</span>
              </Badge>
            </div>
          )}
        </Link>
        
        <CardContent className="p-5 flex-grow flex flex-col">
          <Link to={`/tours/${tour.id}`} className="group">
            <h3 className="text-xl font-bold mb-2 group-hover:text-red-600 transition-colors line-clamp-1">{tour.title}</h3>
          </Link>
          
          <div className="flex flex-wrap gap-3 text-gray-600 text-sm mb-3">
            {tour.duration && (
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1 text-red-500" />
                <span>{tour.duration}</span>
              </div>
            )}
            
            {tour.location && (
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1 text-red-500" />
                <span>{tour.location}</span>
              </div>
            )}
            
            {tour.max_people && (
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1 text-red-500" />
                <span>Máx. {tour.max_people}</span>
              </div>
            )}
          </div>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">{tour.description}</p>
          
          <div className="mt-auto">
            {pricing && pricing.group && (
              <div className="flex items-baseline justify-between mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-lg text-red-600">
                    {pricing.group.discount} CHF
                  </span>
                  {pricing.group.regular > pricing.group.discount && (
                    <span className="text-gray-400 text-xs line-through">
                      {pricing.group.regular} CHF
                    </span>
                  )}
                </div>
                <span className="text-gray-500 text-xs">por persona</span>
              </div>
            )}
            
            <Button className="w-full bg-red-600 hover:bg-red-700 group" asChild>
              <Link to={`/tours/${tour.id}`} className="flex items-center justify-center">
                Ver detalles
                <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
