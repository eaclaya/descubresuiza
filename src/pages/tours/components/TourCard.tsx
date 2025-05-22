import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Users, Star, ChevronRight, Heart } from "lucide-react";
import { Tour } from "../ToursPage";
import ImageWithFallback from "@/components/ImageWithFallback";
import { useState } from "react";
import { useTranslation } from "react-i18next";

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
}

export const TourCard = ({ tour, pricing, variants, blogStyle }: TourCardProps) => {
  const { t, i18n } = useTranslation();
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

  // Function to get the main image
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

  // Helper: Traducción con fallback
  const tWithFallback = (key: string, fallback?: string) => {
    // Evita mostrar la clave si no existe traducción (devuelve fallback o string vacío)
    const translation = t(key, { defaultValue: fallback || "" });
    return translation && translation !== key ? translation : fallback || "";
  };

  // Helper: Para features individuales
  const getFeature = (feature: string, index: number) => {
    const key = `tours.${tour.id}.features.${index}`;
    return tWithFallback(key, feature);
  };

  return (
    <motion.div
      variants={variants}
      className="h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col group bg-white">
        <div className="relative">
          <img 
            src={getMainImage()}
            alt={tWithFallback(
              `tours.${tour.id}.altImage`,
              t("tours.altTourImage", { title: tour.title, defaultValue: `Tour of ${tour.title}` })
            )}
            className={`w-full h-full object-cover transition-all duration-700 rounded-t-md ${isHovered ? 'scale-110' : 'scale-100'}`}
            style={{ aspectRatio: '16/9' }}
          />
          {/* Featured badge */}
          {tour.type === "featured" && (
            <Badge className="absolute top-2 right-2 bg-amber-500 text-white">
              {t("tours.featured", "Destacado")}
            </Badge>
          )}
          {/* Tour type badges */}
          {tour.type === "grupal" && (
            <Badge className="absolute top-2 left-2 bg-blue-600 hover:bg-blue-700 text-white">
              {t("tours.groupTour", "Tour Grupal")}
            </Badge>
          )}
          {tour.type === "privado" && (
            <Badge className="absolute top-2 left-2 bg-purple-600 hover:bg-purple-700 text-white">
              {t("tours.privateTour", "Tour Privado")}
            </Badge>
          )}
          {/* Blog category badge */}
          {blogStyle && isBlogPost(tour) && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-white text-red-600 border border-red-200">
                {tour.category ? t(`categories.${tour.category}`, tour.category) : t("tours.tourism", "Turismo")}
              </Badge>
            </div>
          )}
          {/* Favorite button */}
          <button 
            onClick={handleFavoriteClick}
            className={`absolute top-2 right-2 bg-white/80 hover:bg-white rounded-full p-1.5 transition-colors duration-200 ${isFavorite ? 'text-red-600' : 'text-gray-600'}`}
            aria-label={isFavorite ? t('tours.unfavorite', 'Quitar de favoritos') : t('tours.favorite', 'Agregar a favoritos')}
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
        </div>
        <CardContent className="pt-5 px-5 pb-5 flex flex-col flex-grow">
          <Link to={blogStyle ? `/blog/${tour.id}` : `/tours/${tour.id}`}>
            <h3 className="text-xl font-bold mb-2 text-gray-900 line-clamp-2 hover:text-red-600 transition-colors">
              {tWithFallback(`tours.${tour.id}`, tour.title)}
            </h3>
          </Link>
          {!blogStyle && isTour(tour) && (
            <>
              <p className="text-gray-600 mb-3 text-sm line-clamp-2">
                {isCustomTour
                  ? t('tours.customTourDescription', "Diseñamos experiencias únicas a medida de tus preferencias, tiempo y presupuesto. Nuestros guías especializados te llevan a explorar Suiza según tus intereses, creando un itinerario exclusivo para ti.")
                  : tWithFallback(`tours.${tour.id}.description`, tour.description)
                }
              </p>
              <div className="mt-auto space-y-3">
                {tour.location && (
                  <div className="flex items-center text-sm text-gray-700">
                    <MapPin className="h-4 w-4 mr-2 text-red-500" />
                    <span>{tWithFallback(`tours.${tour.id}.location`, tour.location)}</span>
                  </div>
                )}
                {tour.duration && (
                  <div className="flex items-center text-sm text-gray-700">
                    <Clock className="h-4 w-4 mr-2 text-red-500" />
                    <span>{tWithFallback(`tours.${tour.id}.duration`, tour.duration)}</span>
                  </div>
                )}
                {tour.max_people && (
                  <div className="flex items-center text-sm text-gray-700">
                    <Users className="h-4 w-4 mr-2 text-red-500" />
                    <span>
                      {t('tours.maxPeople', { count: tour.max_people, defaultValue: `Máx. ${tour.max_people} personas` })}
                    </span>
                  </div>
                )}
                <div className="pt-4 border-t border-gray-100">
                  {/* Si tienes presupuestos custom, podrías hacer clave para esto también */}
                  <div className="mb-3">
                    <span className="text-green-600 font-medium">
                      {t('tours.customBudget', 'Presupuesto a medida')}
                    </span>
                  </div>
                </div>
              </div>
              {/* Features */}
              {tour.features && tour.features.length > 0 && (
                <div className="mt-2 space-y-1">
                  {tour.features.map((feature, idx) => (
                    <div className="flex items-center text-gray-700 text-sm" key={idx}>
                      <span className="text-green-600 mr-2">✓</span>
                      <span>{getFeature(feature, idx)}</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
          {blogStyle && isBlogPost(tour) && (
            <div className="mt-2 flex-grow">
              <p className="text-sm text-gray-600 line-clamp-3">
                {tWithFallback(`blog.${tour.id}.excerpt`, tour.excerpt || tour.description)}
              </p>
            </div>
          )}
          <div className="mt-4">
            <Link to={blogStyle ? `/blog/${tour.id}` : `/tours/${tour.id}`} className="w-full block">
              <Button 
                className={`w-full ${isCustomTour ? 'bg-gradient-to-r from-orange-500 to-orange-600' : 'bg-gradient-to-r from-red-600 to-red-700'} hover:from-red-700 hover:to-red-800 flex items-center justify-center group shadow-md`}
                size="lg"
              >
                {blogStyle ? t('blog.readArticle', 'Leer artículo') : t('tours.requestBudget', 'Solicitar presupuesto')}
                <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
