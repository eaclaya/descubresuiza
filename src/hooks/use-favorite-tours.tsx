
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthContext';
import { useToast } from '@/components/ui/use-toast';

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
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Obtener tours favoritos
  const { data: favoriteTours = [], isLoading, error } = useQuery({
    queryKey: ['user-favorites', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data: favorites, error } = await supabase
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

      if (error) {
        console.error('Error fetching favorites:', error);
        throw error;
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

      return mappedFavorites;
    },
    enabled: !!user,
  });

  // Agregar a favoritos
  const addToFavoritesMutation = useMutation({
    mutationFn: async (tourId: string) => {
      if (!user) throw new Error('Usuario no autenticado');

      const { data, error } = await supabase
        .from('user_favorites')
        .insert({
          user_id: user.id,
          tour_id: tourId,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-favorites'] });
      toast({
        title: "Agregado a favoritos",
        description: "El tour ha sido agregado a tus favoritos.",
      });
    },
    onError: (error) => {
      console.error('Error adding to favorites:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo agregar a favoritos.",
      });
    },
  });

  // Remover de favoritos
  const removeFromFavoritesMutation = useMutation({
    mutationFn: async (favoriteId: string) => {
      const { error } = await supabase
        .from('user_favorites')
        .delete()
        .eq('id', favoriteId);

      if (error) throw error;
      return favoriteId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-favorites'] });
      toast({
        title: "Removido de favoritos",
        description: "El tour ha sido removido de tus favoritos.",
      });
    },
    onError: (error) => {
      console.error('Error removing from favorites:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo remover de favoritos.",
      });
    },
  });

  return {
    favoriteTours,
    loading: isLoading,
    error: error?.message || null,
    addToFavorites: addToFavoritesMutation.mutate,
    removeFromFavorites: removeFromFavoritesMutation.mutate,
    isAdding: addToFavoritesMutation.isPending,
    isRemoving: removeFromFavoritesMutation.isPending,
    refetch: () => queryClient.invalidateQueries({ queryKey: ['user-favorites'] }),
  };
};
