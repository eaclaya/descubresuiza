
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthContext';

interface UserStats {
  totalOrders: number;
  completedTours: number;
  totalSpent: number;
  averageSpent: number;
  upcomingReservations: number;
  totalReviews: number;
  averageRating: number;
  favoritesCount: number;
  memberSince: string;
  loyaltyPoints: number;
  loading: boolean;
}

export const useUserStats = (): UserStats => {
  const { user } = useAuth();
  const [stats, setStats] = useState<UserStats>({
    totalOrders: 0,
    completedTours: 0,
    totalSpent: 0,
    averageSpent: 0,
    upcomingReservations: 0,
    totalReviews: 0,
    averageRating: 0,
    favoritesCount: 0,
    memberSince: '',
    loyaltyPoints: 0,
    loading: true,
  });

  useEffect(() => {
    const fetchUserStats = async () => {
      if (!user) {
        setStats(prev => ({ ...prev, loading: false }));
        return;
      }

      try {
        // Obtener reservas del usuario
        const { data: reservations, error: reservationsError } = await supabase
          .from('reservations')
          .select('*, tours(price)')
          .eq('user_id', user.id);

        if (reservationsError) throw reservationsError;

        // Obtener reseñas del usuario
        const { data: reviews, error: reviewsError } = await supabase
          .from('reviews')
          .select('rating')
          .eq('user_id', user.id);

        if (reviewsError) throw reviewsError;

        // Obtener favoritos del usuario
        const { data: favorites, error: favoritesError } = await supabase
          .from('user_favorites')
          .select('id')
          .eq('user_id', user.id);

        if (favoritesError) throw favoritesError;

        // Calcular estadísticas
        const totalOrders = reservations?.length || 0;
        const completedTours = reservations?.filter(r => r.status === 'completada').length || 0;
        const upcomingReservations = reservations?.filter(r => 
          ['pendiente', 'confirmada'].includes(r.status)
        ).length || 0;

        const totalSpent = reservations?.reduce((sum, r) => {
          return sum + (r.tours?.price || 0);
        }, 0) || 0;

        const averageSpent = totalOrders > 0 ? totalSpent / totalOrders : 0;
        const totalReviews = reviews?.length || 0;
        const averageRating = totalReviews > 0 
          ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews 
          : 0;

        const memberSince = user.created_at ? new Date(user.created_at).getFullYear().toString() : '';
        const loyaltyPoints = Math.floor(totalSpent / 10); // 1 punto por cada 10 CHF gastados

        setStats({
          totalOrders,
          completedTours,
          totalSpent,
          averageSpent,
          upcomingReservations,
          totalReviews,
          averageRating,
          favoritesCount: favorites?.length || 0,
          memberSince,
          loyaltyPoints,
          loading: false,
        });
      } catch (error) {
        console.error('Error fetching user stats:', error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    };

    fetchUserStats();
  }, [user]);

  return stats;
};
