
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FavoriteTour } from "@/hooks/use-favorite-tours";
import { Clock, Heart, Trash2, MapPin } from "lucide-react";
import { SITE_DOMAIN } from "@/utils/constants";

interface FavoritesListProps {
  favorites: FavoriteTour[];
  loading: boolean;
  compact?: boolean;
  onRemoveFavorite?: (id: string) => void;
}

export function FavoritesList({ favorites, loading, compact = false, onRemoveFavorite }: FavoritesListProps) {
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

  const handleRemoveFavorite = async (id: string) => {
    if (!onRemoveFavorite) return;
    
    try {
      await onRemoveFavorite(id);
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {favorites.map((favorite) => (
        <div key={favorite.id} className="border rounded-lg overflow-hidden bg-white">
          <div className="h-32 bg-gray-200 relative">
            <img 
              src={favorite.tour.image_url.startsWith('http') ? favorite.tour.image_url : `${SITE_DOMAIN}${favorite.tour.image_url}`}
              alt={favorite.tour.title} 
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/placeholder.svg";
              }}
            />
            {onRemoveFavorite && (
              <Button 
                variant="destructive" 
                size="icon" 
                className="absolute top-2 right-2 w-8 h-8 bg-white/80 hover:bg-red-100 text-red-600"
                onClick={() => handleRemoveFavorite(favorite.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-semibold line-clamp-1">{favorite.tour.title}</h3>
            <div className="flex flex-wrap gap-2 mt-1 text-sm text-gray-500">
              <div className="flex items-center">
                <Clock className="mr-1 h-4 w-4" />
                <span>{favorite.tour.duration}</span>
              </div>
              {favorite.tour.location && (
                <div className="flex items-center">
                  <MapPin className="mr-1 h-4 w-4" />
                  <span>{favorite.tour.location}</span>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center mt-3">
              <span className="font-semibold">CHF {favorite.tour.price.toFixed(2)}</span>
              <Button 
                size="sm" 
                onClick={() => navigate(`/tours/${favorite.tour.id}`)}
              >
                Ver Tour
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FavoritesList;
