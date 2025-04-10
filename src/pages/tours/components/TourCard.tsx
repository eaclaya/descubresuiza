
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { MapPin, Clock, Users, Star, ChevronDown, Eye } from "lucide-react";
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

  return (
    <motion.div
      variants={variants}
      className="group"
    >
      <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="relative">
          <AspectRatio ratio={16 / 9}>
            <ImageWithFallback 
              src={tour.images && tour.images.length >= 3 ? tour.images[2] : 
                   tour.images && tour.images.length >= 2 ? tour.images[1] : 
                   tour.images && tour.images.length > 0 ? tour.images[0] : 
                   tour.image_url || "/placeholder.svg"}
              alt={`Tour de ${tour.title}`}
              className="object-cover w-full h-full rounded-t-md"
              fallbackSrc="/placeholder.svg"
            />
          </AspectRatio>
          {tour.type === "featured" && (
            <Badge className="absolute top-2 right-2 bg-red-600">Destacado</Badge>
          )}
          
          {blogStyle && isBlogPost(tour) && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-white text-red-600 border border-red-200">{tour.category || "Turismo"}</Badge>
            </div>
          )}
        </div>
        <CardContent className="pt-4">
          <h3 className="text-xl font-bold truncate">{tour.title}</h3>
          
          {!blogStyle && isTour(tour) && (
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
              
              {tour.max_people && (
                <div className="flex items-center text-sm text-gray-500">
                  <Users className="h-4 w-4 mr-1 text-red-500" />
                  <span>Hasta {tour.max_people} personas</span>
                </div>
              )}
              
              {tour.rating && (
                <div className="flex items-center text-sm text-gray-500">
                  <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" />
                  <span>{tour.rating}/5 ({tour.reviewsCount || 0} reseñas)</span>
                </div>
              )}
            </div>
          )}
          
          {blogStyle && isBlogPost(tour) && (
            <div className="mt-2">
              <p className="text-sm text-gray-600 line-clamp-3">{tour.excerpt || tour.description}</p>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="h-3 w-3 mr-1" />
                  <span>{tour.readTime || "5 min"} lectura</span>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Eye className="h-3 w-3 mr-1" />
                  <span>{tour.viewCount || Math.floor(Math.random() * 1000) + 100} vistas</span>
                </div>
              </div>
            </div>
          )}
          
          <div className="mt-4 space-y-3">
            {!blogStyle && isTour(tour) && pricing && (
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
            
            <Link to={blogStyle ? `/blog/${tour.id}` : `/tours/${tour.id}`} className="w-full block">
              <Button className="w-full bg-red-600 hover:bg-red-700 mt-2 flex items-center justify-center">
                {blogStyle ? "Leer artículo" : "Ver detalles"}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
