
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FavoriteTour } from "@/hooks/use-favorite-tours";
import { Clock, Heart, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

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
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">No tienes tours favoritos guardados.</p>
        <Button 
          onClick={() => navigate("/tours")}
          className="bg-red-600 hover:bg-red-700"
        >
          Explorar Tours
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {favorites.map((tour) => (
        <Card key={tour.id} className="overflow-hidden hover:shadow-md transition-shadow">
          <div className="h-40 bg-gray-200 relative">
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
              className="absolute top-2 right-2 p-1 rounded-full bg-white/80 hover:bg-white transition-colors"
              aria-label={tour.is_favorite ? "Eliminar de favoritos" : "Añadir a favoritos"}
            >
              <Heart className="h-5 w-5 text-red-600 fill-red-600" />
            </button>
          </div>
          
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-lg line-clamp-1">{tour.title}</CardTitle>
          </CardHeader>
          
          <CardContent className="py-0 px-4 space-y-3">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="mr-1 h-4 w-4" />
              <span>Duración: {tour.duration}</span>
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
          
          <CardFooter className="flex justify-between items-center mt-2 px-4 py-3 border-t">
            <span className="font-semibold">CHF {tour.price.toFixed(2)}</span>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate(`/tours/${tour.id}`)}
              >
                Ver detalles
              </Button>
              <Button 
                size="sm" 
                onClick={() => navigate(`/booking/${tour.id}`)}
              >
                Reservar
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
