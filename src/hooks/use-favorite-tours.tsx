
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthContext";
import { toast } from "sonner";

export interface FavoriteTour {
  id: string;
  title: string;
  duration: string;
  price: number;
  image: string;
}

export function useFavoriteTours() {
  const [favoriteTours, setFavoriteTours] = useState<FavoriteTour[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    async function fetchFavoriteTours() {
      if (!user) {
        setFavoriteTours([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        const { data: favorites, error: favoritesError } = await supabase
          .from("user_favorites")
          .select(`
            tour_id,
            tours:tour_id (
              id,
              title,
              duration,
              price,
              image_url
            )
          `)
          .eq('user_id', user.id);

        if (favoritesError) throw favoritesError;

        const formattedTours: FavoriteTour[] = favorites
          .filter(fav => fav.tours) // Filter out any null tours
          .map(fav => ({
            id: fav.tours.id,
            title: fav.tours.title,
            duration: fav.tours.duration || "1 día",
            price: fav.tours.price,
            image: fav.tours.image_url || "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png"
          }));

        setFavoriteTours(formattedTours);
      } catch (err) {
        console.error("Error al cargar tours favoritos:", err);
        toast.error("No pudimos cargar tus tours favoritos");
      } finally {
        setLoading(false);
      }
    }

    fetchFavoriteTours();
  }, [user]);

  // Función para eliminar un favorito
  const removeFavorite = async (tourId: string) => {
    try {
      if (!user) return;

      const { error } = await supabase
        .from('user_favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('tour_id', tourId);
      
      if (error) throw error;
      
      setFavoriteTours(prev => prev.filter(tour => tour.id !== tourId));
      toast.success("Tour eliminado de favoritos");
      
    } catch (err) {
      console.error("Error al eliminar favorito:", err);
      toast.error("No pudimos eliminar el tour de favoritos");
    }
  };

  return { favoriteTours, loading, removeFavorite };
}
