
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
        
        // En una implementación real, obtendríamos los favoritos del usuario
        // Por ahora, utilizaremos una consulta a la tabla de tours para mostrar algunos ejemplos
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
          image: tour.image_url || "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png"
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

  return { favoriteTours, loading };
}
