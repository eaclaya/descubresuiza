
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FavoriteTour } from "@/hooks/use-favorite-tours";
import { Clock, Heart, MapPin, Users, Star, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface FavoritesListProps {
  favorites: FavoriteTour[];
  loading: boolean;
  onToggleFavorite?: (tourId: string) => void;
}

export function FavoritesList({ favorites, loading, onToggleFavorite }: FavoritesListProps) {
  const navigate = useNavigate();

  const handleToggleFavorite = (e: React.MouseEvent, tourId: string) => {
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(tourId);
      toast.success("Tour eliminado de favoritos");
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300"
      >
        <div className="mx-auto w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-red-50">
          <Heart className="h-8 w-8 text-red-300" />
        </div>
        <p className="text-gray-500 mb-4">No tienes tours favoritos guardados.</p>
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
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {favorites.map((tour) => (
        <motion.div key={tour.id} variants={item}>
          <Card 
            className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col cursor-pointer group"
            onClick={() => navigate(`/tours/${tour.id}`)}
          >
            <div className="h-48 bg-gray-200 relative overflow-hidden">
              <img 
                src={tour.image} 
                alt={tour.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
              <button 
                onClick={(e) => handleToggleFavorite(e, tour.id)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white transition-colors shadow-sm"
                aria-label="Eliminar de favoritos"
              >
                <Heart className="h-5 w-5 text-red-600 fill-red-600" />
              </button>
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <div className="flex items-center text-white">
                  <div className="flex items-center mr-3">
                    <Star className="mr-1 h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm">4.8</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="mr-1 h-4 w-4" />
                    <span className="text-sm">2-12 personas</span>
                  </div>
                </div>
              </div>
            </div>
            
            <CardHeader className="pt-4 pb-2 px-4">
              <CardTitle className="text-lg font-bold line-clamp-1">{tour.title}</CardTitle>
            </CardHeader>
            
            <CardContent className="py-0 px-4 flex-grow">
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="mr-2 h-4 w-4 text-red-500" />
                  <span>Duración: {tour.duration}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="mr-2 h-4 w-4 text-red-500" />
                  <span>Suiza</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="mr-2 h-4 w-4 text-red-500" />
                  <span>Disponible todo el año</span>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                    Popular
                  </Badge>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    Guía en español
                  </Badge>
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="flex justify-between items-center mt-2 px-4 py-3 border-t">
              <span className="font-semibold text-lg">CHF {tour.price.toFixed(2)}</span>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/booking/${tour.id}`);
                  }}
                >
                  Reservar
                </Button>
              </div>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
