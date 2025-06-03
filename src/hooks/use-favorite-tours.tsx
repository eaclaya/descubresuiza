
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthContext';

export interface FavoriteTour {
  id: string;
  tour_id: string;
  created_at: string;
  tour: {
    id: string;
    title: string;
    description: string;
    price: number;
    image_url: string;
    location: string;
    duration: string;
    rating: number;
  };
}

export const useFavoriteTours = () => {
  const [favoriteTours, setFavoriteTours] = useState<FavoriteTour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchFavorites = async () => {
    if (!user) {
      setFavoriteTours([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Obtener favoritos del usuario con información del tour usando las nuevas políticas RLS
      const { data: favorites, error: favoritesError } = await supabase
        .from('user_favorites')
        .select(`
          id,
          tour_id,
          created_at,
          tours:tour_id (
            id,
            title,
            description,
            price,
            image_url,
            location,
            duration,
            rating
          )
        `)
        .order('created_at', { ascending: false });

      if (favoritesError) {
        console.error('Error fetching favorites:', favoritesError);
        throw favoritesError;
      }

      // Mapear los datos a la estructura esperada
      const mappedFavorites: FavoriteTour[] = (favorites || [])
        .filter(fav => fav.tours && typeof fav.tours === 'object' && !Array.isArray(fav.tours))
        .map(fav => {
          const tour = fav.tours as any;
          return {
            id: fav.id,
            tour_id: fav.tour_id,
            created_at: fav.created_at,
            tour: {
              id: tour.id || fav.tour_id,
              title: tour.title || 'Tour sin título',
              description: tour.description || '',
              price: tour.price || 0,
              image_url: tour.image_url || '/placeholder.svg',
              location: tour.location || '',
              duration: tour.duration || '',
              rating: tour.rating || 0,
            }
          };
        });

      setFavoriteTours(mappedFavorites);
    } catch (err: any) {
      console.error('Error fetching favorite tours:', err);
      setError(err.message || 'Error al cargar tours favoritos');
    } finally {
      setLoading(false);
    }
  };

  const addToFavorites = async (tourId: string) => {
    if (!user) {
      throw new Error('Usuario no autenticado');
    }

    try {
      const { error } = await supabase
        .from('user_favorites')
        .insert({
          user_id: user.id,
          tour_id: tourId,
        });

      if (error) {
        console.error('Error adding to favorites:', error);
        throw error;
      }

      // Recargar favoritos
      await fetchFavorites();
    } catch (err: any) {
      console.error('Error adding to favorites:', err);
      throw err;
    }
  };

  const removeFromFavorites = async (favoriteId: string) => {
    if (!user) {
      throw new Error('Usuario no autenticado');
    }

    try {
      const { error } = await supabase
        .from('user_favorites')
        .delete()
        .eq('id', favoriteId);

      if (error) {
        console.error('Error removing from favorites:', error);
        throw error;
      }

      // Actualizar estado local inmediatamente
      setFavoriteTours(prev => prev.filter(fav => fav.id !== favoriteId));
    } catch (err: any) {
      console.error('Error removing from favorites:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, [user]);

  return {
    favoriteTours,
    loading,
    error,
    addToFavorites,
    removeFromFavorites,
    refetch: fetchFavorites,
  };
};
