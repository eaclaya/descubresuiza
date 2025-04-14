
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { MapPin, Clock, Users, Star, ChevronRight } from "lucide-react";
import { Tour } from "../ToursPage";
import ImageWithFallback from "@/components/ImageWithFallback";

// New interface for blog posts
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
}

export const TourCard = ({ tour, pricing, variants, blogStyle }: TourCardProps) => {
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

  return (
    <motion.div
      variants={variants}
      className="group h-full"
    >
      <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="relative">
          <AspectRatio ratio={16 / 9} className="bg-gray-100">
            <ImageWithFallback 
              src={getMainImage()}
              alt={`Tour de ${tour.title}`}
              className="object-cover w-full h-full rounded-t-md transition-transform duration-500 group-hover:scale-105"
              fallbackSrc="/placeholder.svg"
            />
          </AspectRatio>
          {tour.type === "featured" && (
            <Badge className="absolute top-2 right-2 bg-red-600 text-white">Destacado</Badge>
          )}
          
          {tour.type === "grupal" && (
            <Badge className="absolute top-2 left-2 bg-blue-600 text-white">
              Tour Grupal
            </Badge>
          )}
          
          {tour.type === "privado" && (
            <Badge className="absolute top-2 left-2 bg-purple-600 text-white">
              Tour Privado
            </Badge>
          )}
          
          {blogStyle && isBlogPost(tour) && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-white text-red-600 border border-red-200">{tour.category || "Turismo"}</Badge>
            </div>
          )}
          
          {/* Rating badge */}
          {!blogStyle && isTour(tour) && tour.rating && (
            <div className="absolute bottom-2 right-2">
              <Badge className="bg-amber-500/90 text-white flex items-center gap-1">
                <Star className="h-3 w-3 fill-white" />
                <span>{tour.rating.toFixed(1)}</span>
                {tour.reviewsCount && <span className="text-xs">({tour.reviewsCount})</span>}
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="pt-4 flex flex-col flex-grow">
          <h3 className="text-xl font-bold mb-2 text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors">{tour.title}</h3>
          
          {!blogStyle && isTour(tour) && (
            <>
              <p className="text-gray-600 mb-3 text-sm line-clamp-2">{tour.description}</p>
              
              <div className="mt-auto space-y-2">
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
                
                {tour.max_people && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Users className="h-4 w-4 mr-1 text-red-500" />
                    <span>Hasta {tour.max_people} personas</span>
                  </div>
                )}
              </div>
              
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-baseline gap-2 mb-3">
                  <div className="font-bold text-lg text-red-600">
                    Desde {tour.price} CHF
                  </div>
                  {tour.regularPrice && tour.regularPrice > tour.price && (
                    <span className="text-gray-500 text-sm line-through">{tour.regularPrice} CHF</span>
                  )}
                </div>
              </div>
            </>
          )}
          
          {blogStyle && isBlogPost(tour) && (
            <div className="mt-2 flex-grow">
              <p className="text-sm text-gray-600 line-clamp-3">{tour.excerpt || tour.description}</p>
            </div>
          )}
          
          <div className="mt-4">
            <Link to={blogStyle ? `/blog/${tour.id}` : `/tours/${tour.id}`} className="w-full block">
              <Button className="w-full bg-red-600 hover:bg-red-700 flex items-center justify-center group">
                {blogStyle ? "Leer artículo" : "Ver detalles"}
                <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
