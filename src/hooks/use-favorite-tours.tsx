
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
  is_favorite: boolean;
}

export function useFavoriteTours() {
  const [favoriteTours, setFavoriteTours] = useState<FavoriteTour[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchFavoriteTours();
  }, [user]);

  async function fetchFavoriteTours() {
    if (!user) {
      setFavoriteTours([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      // Obtener los tours favoritos del usuario desde la tabla user_favorites
      const { data: userFavorites, error: favoritesError } = await supabase
        .from("user_favorites")
        .select("tour_id")
        .eq("user_id", user.id);
      
      if (favoritesError) throw favoritesError;
      
      // Obtener todos los tours y marcar los favoritos
      const { data: tours, error: toursError } = await supabase
        .from("tours")
        .select("id, title, duration, price, image_url");
      
      if (toursError) throw toursError;

      // Crear un conjunto de IDs favoritos para búsqueda rápida
      const favoriteIds = new Set(userFavorites?.map(fav => fav.tour_id) || []);
      
      // Formatear los tours y marcar los favoritos
      const formattedTours: FavoriteTour[] = tours
        .map(tour => ({
          id: tour.id,
          title: tour.title,
          duration: tour.duration || "1 día",
          price: tour.price,
          image: tour.image_url || "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
          is_favorite: favoriteIds.has(tour.id)
        }))
        .filter(tour => tour.is_favorite);

      setFavoriteTours(formattedTours);
    } catch (err) {
      console.error("Error al cargar tours favoritos:", err);
      toast.error("No pudimos cargar tus tours favoritos");
    } finally {
      setLoading(false);
    }
  }

  const toggleFavorite = async (tourId: string) => {
    if (!user) {
      toast.error("Debes iniciar sesión para guardar favoritos");
      return;
    }

    try {
      const isFavorite = favoriteTours.some(tour => tour.id === tourId);

      if (isFavorite) {
        // Eliminar de favoritos
        const { error } = await supabase
          .from("user_favorites")
          .delete()
          .eq("user_id", user.id)
          .eq("tour_id", tourId);

        if (error) throw error;
        
        setFavoriteTours(prev => prev.filter(tour => tour.id !== tourId));
        toast.success("Tour eliminado de favoritos");
      } else {
        // Agregar a favoritos
        const { error } = await supabase
          .from("user_favorites")
          .insert({ user_id: user.id, tour_id: tourId });

        if (error) throw error;
        
        // Obtener los detalles del tour
        const { data: tourData, error: tourError } = await supabase
          .from("tours")
          .select("id, title, duration, price, image_url")
          .eq("id", tourId)
          .single();
        
        if (tourError) throw tourError;
        
        const newFavoriteTour: FavoriteTour = {
          id: tourData.id,
          title: tourData.title,
          duration: tourData.duration || "1 día",
          price: tourData.price,
          image: tourData.image_url || "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
          is_favorite: true
        };
        
        setFavoriteTours(prev => [...prev, newFavoriteTour]);
        toast.success("Tour añadido a favoritos");
      }

      // Actualizar la lista de favoritos
      fetchFavoriteTours();
    } catch (err) {
      console.error("Error al gestionar favorito:", err);
      toast.error("No pudimos actualizar tus favoritos");
    }
  };

  return { favoriteTours, loading, toggleFavorite };
}
