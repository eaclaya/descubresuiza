
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FavoriteTour } from "@/hooks/use-favorite-tours";
import { Clock, Heart, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

interface FavoritesListProps {
  favorites: FavoriteTour[];
  loading: boolean;
  onToggleFavorite?: (tourId: string) => void;
}

export function FavoritesList({ favorites, loading, onToggleFavorite }: FavoritesListProps) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <div key={i} className="border rounded-lg overflow-hidden bg-white">
            <Skeleton className="h-32 w-full" />
            <div className="p-4 space-y-3">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="flex justify-between items-center mt-2">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-9 w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <motion.div 
        className="text-center py-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-4 text-red-600">
          <Heart className="h-16 w-16 mx-auto mb-2 stroke-red-600/30 fill-red-600/30" />
          <p className="text-gray-500">No tienes tours favoritos guardados.</p>
        </div>
        <Button 
          onClick={() => navigate("/tours")}
          className="bg-red-600 hover:bg-red-700"
        >
          Explorar Tours
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {favorites.map((tour, index) => (
        <motion.div
          key={tour.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <Card className="overflow-hidden hover:shadow-md transition-shadow border-gray-200 h-full flex flex-col">
            <div className="h-44 bg-gray-200 relative">
              <img 
                src={tour.image} 
                alt={tour.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
              <button 
                onClick={() => onToggleFavorite && onToggleFavorite(tour.id)}
                className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
                aria-label={tour.is_favorite ? "Eliminar de favoritos" : "Añadir a favoritos"}
              >
                <Heart className="h-5 w-5 text-red-600 fill-red-600" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent text-white p-3">
                <h3 className="font-semibold text-lg line-clamp-1">{tour.title}</h3>
              </div>
            </div>
            
            <CardContent className="py-3 px-4 space-y-3 flex-grow">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="mr-1 h-4 w-4" />
                  <span>Duración: {tour.duration}</span>
                </div>
                
                <div className="flex items-center text-amber-500">
                  <Star className="fill-amber-500 h-4 w-4" />
                  <span className="text-sm ml-1">4.8</span>
                </div>
              </div>
              
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="mr-1 h-4 w-4" />
                <span>Suiza</span>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                  Popular
                </Badge>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Guía en español
                </Badge>
              </div>
            </CardContent>
            
            <CardFooter className="flex justify-between items-center mt-auto px-4 py-3 border-t">
              <span className="font-semibold text-red-600">CHF {tour.price.toFixed(2)}</span>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => navigate(`/tour/${tour.id}`)}
                >
                  Ver detalles
                </Button>
                <Button 
                  size="sm"
                  className="bg-red-600 hover:bg-red-700"
                  onClick={() => navigate(`/booking/${tour.id}`)}
                >
                  Reservar
                </Button>
              </div>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
