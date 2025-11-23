
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/components/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { apiClient } from '@/lib/api-client';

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

      const response = await apiClient.getFavorites<{ data?: any[] }>();
      const favorites = Array.isArray(response?.data) ? response.data : (Array.isArray(response as any) ? (response as any) : []);

      const mappedFavorites: FavoriteTour[] = (favorites || []).map((fav: any) => {
        const tour = fav.tour || {};
        return {
          id: String(fav.id),
          tour_id: String(tour.id || fav.tour_id || ''),
          created_at: fav.created_at,
          tour: {
            id: String(tour.id || fav.tour_id || ''),
            title: tour.title || 'Tour sin título',
            description: tour.short_description || tour.description || '',
            price: tour.base_price || 0,
            image_url: tour.featured_image_url || '/placeholder.svg',
            location: tour.stops?.[0]?.title || '',
            duration: tour.duration_hours ? `${tour.duration_hours} horas` : '',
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

      const numericId = Number(tourId);
      if (Number.isNaN(numericId)) {
        throw new Error('ID de tour inválido');
      }

      const response = await apiClient.addFavorite(numericId);
      return response;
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
      const matchingFavorite = favoriteTours.find(
        (fav) => fav.id === favoriteId || fav.tour_id === favoriteId
      );
      const tourId = Number(matchingFavorite?.tour_id || favoriteId);
      if (!Number.isNaN(tourId)) {
        await apiClient.removeFavorite(tourId);
      }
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
