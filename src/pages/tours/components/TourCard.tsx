
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { MapPin, Clock, Users, Star, ChevronDown } from "lucide-react";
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
      className="group"
    >
      <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="relative">
          <AspectRatio ratio={16 / 9}>
            <ImageWithFallback 
              src={tour.tourImages && tour.tourImages.length >= 3 ? tour.tourImages[2] : 
                   tour.tourImages && tour.tourImages.length >= 2 ? tour.tourImages[1] : 
                   tour.tourImages && tour.tourImages.length > 0 ? tour.tourImages[0] : 
                   tour.image || "/placeholder.svg"}
              alt={`Tour de ${tour.title}`}
              title={`Tour de ${tour.title} - Descubre Suiza`}
              className="object-cover w-full h-full rounded-t-md"
              fallbackSrc="/placeholder.svg"
            />
          </AspectRatio>
          {tour.featured && (
            <Badge className="absolute top-2 right-2 bg-red-600">Destacado</Badge>
          )}
        </div>
        <CardContent className="pt-4">
          <h3 className="text-xl font-bold truncate">{tour.title}</h3>
          
          <div className="mt-2 space-y-2">
            {tour.location && (
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="h-4 w-4 mr-1 text-red-500" />
                <span>{tour.location}</span>
              </div>
            )}
            
            {tour.duration && (
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="h-4 w-4 mr-1 text-red-500" />
                <span>{tour.duration}</span>
              </div>
            )}
            
            {tour.groupSize && (
              <div className="flex items-center text-sm text-gray-500">
                <Users className="h-4 w-4 mr-1 text-red-500" />
                <span>Hasta {tour.groupSize} personas</span>
              </div>
            )}
            
            {tour.rating && (
              <div className="flex items-center text-sm text-gray-500">
                <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" />
                <span>{tour.rating}/5 ({tour.reviews} reseñas)</span>
              </div>
            )}
          </div>
          
          <div className="mt-4 space-y-3">
            {pricing && (
              <>
                {pricing.group && (
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm text-gray-600">Tour grupal:</span>
                    <div className="text-right">
                      <span className="text-lg font-bold text-red-600">CHF {pricing.group.discount}</span>
                      {pricing.group.regular > pricing.group.discount && (
                        <span className="text-sm text-gray-400 line-through ml-2">
                          CHF {pricing.group.regular}
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                {pricing.private && (
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm text-gray-600">Tour privado:</span>
                    <div className="text-right">
                      <span className="text-lg font-bold text-red-600">CHF {pricing.private.discount}</span>
                      {pricing.private.regular > pricing.private.discount && (
                        <span className="text-sm text-gray-400 line-through ml-2">
                          CHF {pricing.private.regular}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
            
            <Button className="w-full bg-red-600 hover:bg-red-700 mt-2" asChild>
              <Link to={`/tours/${tour.slug}`} className="flex items-center justify-center">
                Ver detalles
                <ChevronDown className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
