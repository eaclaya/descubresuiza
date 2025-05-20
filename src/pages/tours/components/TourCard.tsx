import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Star, Users } from "lucide-react";
import { Tour, TourPlans } from "../ToursPage";
import { useState } from "react";

interface TourCardProps {
  tour: Tour;
  pricing: TourPlans[string];
  variants: any;
  t: (key: string, options?: any) => string;
}

export const TourCard = ({
  tour,
  pricing,
  variants,
  t
}: TourCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);
  
  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };
  
  // Calcular el precio base (el más bajo disponible)
  const basePrice = pricing?.group?.discount || pricing?.group?.regular || tour.price || 0;
  
  // Determinar si hay un descuento
  const hasDiscount = pricing?.group?.discount && pricing?.group?.regular && pricing?.group?.discount < pricing?.group?.regular;
  
  return (
    <motion.div variants={variants}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
        <div className="relative">
          <Link to={`/tour/${tour.id}`}>
            <img
              src={tour.image_url}
              alt={t(`tours.${tour.id}`, { defaultValue: tour.title })}
              className="w-full h-48 object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/placeholder.svg";
              }}
            />
          </Link>
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {tour.type === "grupal" && (
              <Badge className="bg-blue-500 hover:bg-blue-600">
                {t("tours.groupTour")}
              </Badge>
            )}
            {tour.type === "privado" && (
              <Badge className="bg-purple-500 hover:bg-purple-600">
                {t("tours.privateTour")}
              </Badge>
            )}
          </div>
          
          {/* Favorite button */}
          <button
            onClick={toggleFavorite}
            className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
            aria-label={isFavorite ? t("tours.unfavorite") : t("tours.favorite")}
          >
            <Heart
              className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}`}
            />
          </button>
        </div>
        
        <div className="p-5 flex flex-col flex-grow">
          <Link to={`/tour/${tour.id}`} className="group">
            <h3 className="text-lg font-semibold mb-2 group-hover:text-red-600 transition-colors">
              {t(`tours.${tour.id}`, { defaultValue: tour.title })}
            </h3>
          </Link>
          
          {/* Location */}
          {tour.location && (
            <div className="flex items-center text-gray-500 text-sm mb-2">
              <MapPin className="h-4 w-4 mr-1" />
              <span>{t(`destinations.${tour.id}.location`, { defaultValue: tour.location })}</span>
            </div>
          )}
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {t(`destinations.${tour.id}.teaser`, { defaultValue: tour.description })}
          </p>
          
          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tour.features?.slice(0, 2).map((feature, index) => (
              <Badge key={index} variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                {feature}
              </Badge>
            ))}
            {tour.max_people && (
              <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                <Users className="h-3 w-3 mr-1" />
                {t('tours.maxPeople', { count: tour.max_people })}
              </Badge>
            )}
          </div>
          
          <div className="mt-auto">
            {/* Duration */}
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-500">{tour.duration}</span>
              
              {/* Rating */}
              {tour.rating && (
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                  <span className="text-sm font-medium">{tour.rating}</span>
                  {tour.reviewsCount && (
                    <span className="text-xs text-gray-500 ml-1">({tour.reviewsCount})</span>
                  )}
                </div>
              )}
            </div>
            
            {/* Price */}
            <div className="flex items-end justify-between">
              <div>
                {hasDiscount && (
                  <span className="text-sm text-gray-500 line-through mr-2">
                    CHF {pricing.group.regular}
                  </span>
                )}
                <span className="text-lg font-bold text-red-600">
                  CHF {basePrice}
                </span>
              </div>
              
              <Button asChild size="sm" className="bg-red-600 hover:bg-red-700">
                <Link to={`/tour/${tour.id}`}>
                  {t("navigation.book")}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
