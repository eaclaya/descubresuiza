
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, ChevronRight, Heart, ArrowRight } from "lucide-react";
import { Tour } from "../ToursPage";
import ImageWithFallback from "@/components/ImageWithFallback";
import { useState } from "react";

// Interface for blog posts
export interface BlogPost {
  id: number;
  title: string;
  excerpt?: string;
  description?: string;
  category?: string;
  image_url?: string;
  author?: string;
  date?: string;
  readTime?: string;
  viewCount?: number;
  tags?: string[];
  type?: string;
  images?: string[];
  location?: string;
  max_people?: number;
  rating?: number;
  reviewsCount?: number;
}

interface TourCardProps {
  tour: Tour | BlogPost;
  pricing?: {
    group: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
  variants?: any;
  blogStyle?: boolean;
  compact?: boolean;
}

export const TourCard = ({ tour, pricing, variants, blogStyle, compact }: TourCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  // Function to determine if the object is a blog post
  const isBlogPost = (item: Tour | BlogPost): item is BlogPost => {
    return blogStyle === true;
  };

  // Function to determine if the object is a tour
  const isTour = (item: Tour | BlogPost): item is Tour => {
    return !blogStyle && 'price' in item && 'duration' in item && 'features' in item;
  };

  // Function to get the main image - aseguramos mostrar la primera imagen del array images
  const getMainImage = () => {
    if (tour.images && tour.images.length > 0) {
      return tour.images[0]; // Siempre tomamos la primera imagen del array
    }
    return tour.image_url || "/placeholder.svg";
  };
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  // Verificamos si es el tour personalizado para darle un tratamiento especial
  const isCustomTour = tour.id === "personalizado";

  // Determine classes based on compact mode
  const imageAspectRatio = compact ? "aspect-[3/2]" : "aspect-[16/9]";
  const cardHeightClass = compact ? "h-full" : "h-full";
  const titleClass = compact ? "text-lg font-bold mb-1" : "text-xl font-bold mb-2";
  const descriptionClass = compact ? "text-xs line-clamp-1 mb-2" : "text-sm line-clamp-2 mb-3";

  return (
    <motion.div
      variants={variants}
      className={cardHeightClass}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group bg-white">
        <div className={`relative ${imageAspectRatio} overflow-hidden`}>
          <img 
            src={getMainImage()}
            alt={`Tour de ${tour.title}`}
            className={`w-full h-full object-cover transition-all duration-700 rounded-t-md ${isHovered ? 'scale-110' : 'scale-100'}`}
          />
          <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
          
          {/* Featured badge */}
          {tour.type === "featured" && (
            <Badge className="absolute top-2 right-2 bg-amber-500 text-white">Destacado</Badge>
          )}
          
          {/* Tour type badges */}
          {tour.type === "grupal" && (
            <Badge className="absolute top-2 left-2 bg-blue-600 hover:bg-blue-700 text-white">
              Tour Grupal
            </Badge>
          )}
          
          {tour.type === "privado" && (
            <Badge className="absolute top-2 left-2 bg-purple-600 hover:bg-purple-700 text-white">
              Tour Privado
            </Badge>
          )}
          
          {/* Blog category badge */}
          {blogStyle && isBlogPost(tour) && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-white text-red-600 border border-red-200">{tour.category || "Turismo"}</Badge>
            </div>
          )}
          
          {/* Favorite button */}
          <button 
            onClick={handleFavoriteClick}
            className={`absolute top-2 right-2 bg-white/80 hover:bg-white rounded-full p-1.5 transition-colors duration-200 ${isFavorite ? 'text-red-600' : 'text-gray-600'}`}
            aria-label={isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-red-600' : 'fill-transparent'}`} />
          </button>
          
          {/* Rating badge */}
          {!blogStyle && isTour(tour) && tour.rating && !isCustomTour && (
            <div className="absolute bottom-2 right-2">
              <Badge className="bg-amber-500/90 text-white flex items-center gap-1 shadow-sm">
                <Star className="h-3 w-3 fill-white" />
                <span>{tour.rating.toFixed(1)}</span>
                {tour.reviewsCount && <span className="text-xs">({tour.reviewsCount})</span>}
              </Badge>
            </div>
          )}

          {/* Location overlay for compact mode */}
          {compact && tour.location && (
            <div className="absolute bottom-2 left-2">
              <Badge className="bg-white/80 text-gray-700 flex items-center gap-1">
                <MapPin className="h-3 w-3 text-red-500" />
                <span className="text-xs">{tour.location}</span>
              </Badge>
            </div>
          )}
        </div>
        
        <CardContent className={`pt-4 px-4 pb-4 flex flex-col flex-grow ${compact ? 'space-y-2' : 'space-y-3'}`}>
          <Link to={blogStyle ? `/blog/${tour.id}` : `/tours/${tour.id}`}>
            <h3 className={`${titleClass} text-gray-900 line-clamp-2 hover:text-red-600 transition-colors`}>{tour.title}</h3>
          </Link>
          
          {!blogStyle && isTour(tour) && !isCustomTour && (
            <>
              {!compact && (
                <p className={descriptionClass}>{tour.description}</p>
              )}
              
              <div className={`mt-auto ${compact ? 'space-y-2' : 'space-y-3'}`}>
                {!compact && tour.location && (
                  <div className="flex items-center text-sm text-gray-700">
                    <MapPin className="h-4 w-4 mr-2 text-red-500" />
                    <span>{tour.location}</span>
                  </div>
                )}
                
                <div className="flex items-center text-sm text-gray-700">
                  <Clock className="h-4 w-4 mr-2 text-red-500" />
                  <span>{tour.duration}</span>
                </div>
                
                {!compact && tour.max_people && (
                  <div className="flex items-center text-sm text-gray-700">
                    <Users className="h-4 w-4 mr-2 text-red-500" />
                    <span>Hasta {tour.max_people} personas</span>
                  </div>
                )}
                
                <div className="pt-2 border-t border-gray-100">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <div className={`font-bold ${compact ? 'text-lg' : 'text-xl'} text-red-600`}>
                        Desde {tour.price} CHF
                      </div>
                      {tour.regularPrice && tour.regularPrice > tour.price && (
                        <span className="text-gray-500 text-sm line-through">{tour.regularPrice} CHF</span>
                      )}
                    </div>
                    
                    {tour.regularPrice && tour.regularPrice > tour.price && (
                      <Badge className="bg-green-500 text-white">
                        -{Math.round(((tour.regularPrice - tour.price) / tour.regularPrice) * 100)}%
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
          
          {blogStyle && isBlogPost(tour) && (
            <div className="mt-2 flex-grow">
              <p className="text-sm text-gray-600 line-clamp-3">{tour.excerpt || tour.description}</p>
            </div>
          )}
          
          <div className="mt-auto pt-2">
            <Link to={blogStyle ? `/blog/${tour.id}` : `/tours/${tour.id}`} className="w-full block">
              {compact ? (
                <Button 
                  variant="ghost" 
                  className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 p-0 h-auto flex justify-end items-center group"
                >
                  Ver detalles
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              ) : (
                <Button 
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 flex items-center justify-center group"
                  size="lg"
                >
                  {blogStyle ? "Leer artículo" : "Ver detalles"}
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              )}
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
