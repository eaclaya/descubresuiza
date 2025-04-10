
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Users, Star, ChevronRight } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Tour, TourPlans } from "../ToursPage";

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
  const displayPrice = tour.price;
  const displayRegularPrice = tour.regularPrice || (pricing?.group?.regular || displayPrice);
  const isDiscounted = displayRegularPrice > displayPrice;
  
  // Asegurarse de que siempre hay una imagen válida
  const imageUrl = tour.image_url || "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png";
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Lógica para añadir a favoritos
  };

  return (
    <motion.div variants={variants}>
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg group border border-gray-200">
        <Link to={`/tours/${tour.id}`} className="relative">
          <AspectRatio ratio={4/3} className="relative overflow-hidden bg-gray-100">
            <img 
              src={imageUrl} 
              alt={tour.title} 
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </AspectRatio>
          
          <div className="absolute top-0 left-0 w-full p-3 flex justify-between items-start">
            <div className="flex gap-2">
              {tour.type && (
                <Badge className={`
                  ${tour.type === 'grupal' ? 'bg-blue-600' : 'bg-purple-600'} 
                  text-white hover:${tour.type === 'grupal' ? 'bg-blue-700' : 'bg-purple-700'}
                `}>
                  Tour {tour.type}
                </Badge>
              )}
              
              {isDiscounted && (
                <Badge className="bg-green-600 text-white hover:bg-green-700">
                  Oferta
                </Badge>
              )}
            </div>
            
            <button 
              onClick={handleFavoriteClick}
              className="bg-white/80 hover:bg-white rounded-full p-1.5 transition-colors duration-200 text-gray-600 hover:text-red-600"
              aria-label="Añadir a favoritos"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
          
          {(tour.rating && tour.rating > 0) && (
            <div className="absolute bottom-3 right-3">
              <Badge className="bg-amber-500/90 text-white hover:bg-amber-600 flex items-center gap-1 shadow-sm">
                <Star className="h-3 w-3 fill-white" />
                <span>{tour.rating.toFixed(1)}</span>
                {tour.reviewsCount && <span className="text-xs">({tour.reviewsCount})</span>}
              </Badge>
            </div>
          )}
        </Link>
        
        <CardContent className="p-6 flex-grow flex flex-col">
          <Link to={`/tours/${tour.id}`} className="group">
            <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2">{tour.title}</h3>
          </Link>
          
          <div className="flex flex-wrap items-center text-gray-600 text-sm mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {tour.duration}
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {tour.location || "Suiza"}
            </div>
            {tour.max_people && (
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                Máx. {tour.max_people}
              </div>
            )}
          </div>
          
          <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{tour.description}</p>
          
          <div className="mt-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-baseline gap-2">
                <div className="font-bold text-xl text-red-600">
                  {displayPrice} CHF
                </div>
                {isDiscounted && (
                  <span className="text-gray-500 text-sm line-through">{displayRegularPrice} CHF</span>
                )}
              </div>
              <div className="text-gray-500 text-sm">por persona</div>
            </div>
            
            <div className="space-y-2 mb-4">
              {tour.features?.slice(0, 3).map((feature, idx) => (
                <div key={idx} className="flex items-start text-sm">
                  <span className="text-green-600 mr-1.5 mt-0.5">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-4">
              <Link to={`/tours/${tour.id}`} className="block">
                <Button className="w-full bg-red-600 hover:bg-red-700 shadow-sm flex items-center justify-center gap-2">
                  Ver detalles
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
