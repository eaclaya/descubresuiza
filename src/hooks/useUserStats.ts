import { useState, useEffect } from 'react';
import { useAuth } from '@/components/AuthContext';
import { apiClient } from '@/lib/api-client';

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
    loading: true
  });

  useEffect(() => {
    const fetchUserStats = async () => {
      if (!user) {
        setStats((prev) => ({ ...prev, loading: false }));
        return;
      }

      try {
        const ordersResponse = await apiClient.getOrders<{ data?: any[] }>();
        const orders = Array.isArray(ordersResponse?.data) ? ordersResponse.data : (Array.isArray(ordersResponse as any) ? (ordersResponse as any) : []);

        const bookingsResponse = await apiClient.getBookings<{ data?: any[] }>();
        const bookings = Array.isArray(bookingsResponse?.data) ? bookingsResponse.data : (Array.isArray(bookingsResponse as any) ? (bookingsResponse as any) : []);

        const reviewsResponse = await apiClient.getMyReviews<{ data?: Array<{ rating: number }> }>();
        const reviews = Array.isArray(reviewsResponse?.data) ? reviewsResponse.data : (Array.isArray(reviewsResponse as any) ? (reviewsResponse as any) : []);

        const favoritesResponse = await apiClient.getFavorites<{ data?: any[] }>();
        const favorites = Array.isArray(favoritesResponse?.data) ? favoritesResponse.data : (Array.isArray(favoritesResponse as any) ? (favoritesResponse as any) : []);

        const totalOrders = (orders?.length || 0) + (bookings?.length || 0);
        const completedTours = orders?.filter((o: any) => o.status === 'completed' || o.payment_status === 'paid').length || 0;
        const upcomingReservations = bookings?.filter((b: any) => ['pending', 'confirmed'].includes(b.status)).length || 0;

        const totalSpent =
          orders?.reduce((sum: number, order: any) => {
            const orderTotal = typeof order.total === 'string' ? parseFloat(order.total) : order.total || 0;
            return sum + orderTotal;
          }, 0) || 0;

        const averageSpent = totalOrders > 0 ? totalSpent / totalOrders : 0;
        const totalReviews = reviews?.length || 0;
        const averageRating = totalReviews > 0 ? reviews.reduce((sum: number, r: any) => sum + (r.rating || 0), 0) / totalReviews : 0;

        const memberSince = (user as any)?.created_at ? new Date((user as any).created_at).getFullYear().toString() : '';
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
          loading: false
        });
      } catch (error) {
        console.error('Error fetching user stats:', error);
        setStats((prev) => ({ ...prev, loading: false }));
      }
    };

    fetchUserStats();
  }, [user]);

  return stats;
};
