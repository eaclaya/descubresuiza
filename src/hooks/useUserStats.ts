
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
        console.log('Fetching user stats for user:', user.id);

        // Obtener órdenes del usuario
        const { data: orders, error: ordersError } = await supabase
          .from('orders')
          .select('*')
          .eq('user_id', user.id);

        if (ordersError) {
          console.error('Error fetching orders:', ordersError);
        }

        // Obtener bookings del usuario
        const { data: bookings, error: bookingsError } = await supabase
          .from('bookings')
          .select('*')
          .eq('user_id', user.id);

        if (bookingsError) {
          console.error('Error fetching bookings:', bookingsError);
        }

        // Obtener reseñas del usuario
        const { data: reviews, error: reviewsError } = await supabase
          .from('reviews')
          .select('rating')
          .eq('user_id', user.id);

        if (reviewsError) {
          console.error('Error fetching reviews:', reviewsError);
        }

        // Obtener favoritos del usuario
        const { data: favorites, error: favoritesError } = await supabase
          .from('user_favorites')
          .select('id')
          .eq('user_id', user.id);

        if (favoritesError) {
          console.error('Error fetching favorites:', favoritesError);
        }

        // Calcular estadísticas basadas en orders y bookings
        const allBookings = [...(orders || []), ...(bookings || [])];
        const totalOrders = allBookings.length;
        const completedTours = orders?.filter(o => o.status === 'completed').length || 0;
        const upcomingReservations = [...(orders || []), ...(bookings || [])]
          .filter(item => {
            if ('status' in item) {
              return ['pending', 'confirmed'].includes(item.status || '');
            }
            return false;
          }).length;

        const totalSpent = orders?.reduce((sum, order) => {
          return sum + (order.amount || 0);
        }, 0) || 0;

        const averageSpent = totalOrders > 0 ? totalSpent / totalOrders : 0;
        const totalReviews = reviews?.length || 0;
        const averageRating = totalReviews > 0 
          ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews 
          : 0;

        const memberSince = user.created_at ? new Date(user.created_at).getFullYear().toString() : '';
        const loyaltyPoints = Math.floor(totalSpent / 10); // 1 punto por cada 10 CHF gastados

        console.log('Calculated stats:', {
          totalOrders,
          completedTours,
          upcomingReservations,
          totalSpent,
          averageSpent,
          totalReviews,
          averageRating,
          favoritesCount: favorites?.length || 0,
          memberSince,
          loyaltyPoints
        });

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
