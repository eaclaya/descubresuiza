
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
  location?: string;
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
        
        // En una implementación real, buscaríamos en una tabla de favoritos del usuario
        // Por ahora, obtenemos tours reales desde la base de datos
        const { data: tours, error } = await supabase
          .from("tours")
          .select("id, title, duration, price, image_url")
          .limit(4);

        if (error) throw error;

        const formattedTours: FavoriteTour[] = tours.map(tour => ({
          id: tour.id,
          title: tour.title,
          duration: tour.duration || "1 día",
          price: tour.price,
          image: tour.image_url || "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
          location: undefined // Setting it explicitly as undefined since the column doesn't exist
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

      // En una implementación real, eliminaríamos el favorito de la base de datos
      // Por ahora, solo actualizamos el estado local
      setFavoriteTours(prev => prev.filter(tour => tour.id !== tourId));
      
      toast.success("Tour eliminado de favoritos");
      
      // Aquí iría la llamada a Supabase para eliminar el favorito
      // const { error } = await supabase
      //   .from('user_favorites')
      //   .delete()
      //   .eq('user_id', user.id)
      //   .eq('tour_id', tourId);
      
      // if (error) throw error;
      
    } catch (err) {
      console.error("Error al eliminar favorito:", err);
      toast.error("No pudimos eliminar el tour de favoritos");
    }
  };

  return { favoriteTours, loading, removeFavorite };
}
