import { useState, useEffect } from 'react';
import { useAuth } from '@/components/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { apiClient } from '@/lib/api-client';

interface ActivityItem {
  id: string;
  type: 'booking' | 'review' | 'payment' | 'quote' | 'notification';
  title: string;
  description: string;
  time: string;
  color: string;
}

export const useUserActivity = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserActivity = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const allActivities: ActivityItem[] = [];

        const ordersResponse = await apiClient.getOrders<{ data?: any[] }>();
        const orders = Array.isArray(ordersResponse?.data) ? ordersResponse.data : (Array.isArray(ordersResponse as any) ? (ordersResponse as any) : []);

        orders?.slice(0, 5).forEach((order: any) => {
          const createdAt = order.created_at || new Date().toISOString();
          const title = order.items?.[0]?.tour?.title || 'Tour personalizado';
          allActivities.push({
            id: String(order.id || order.order_number),
            type: 'booking',
            title: 'Reserva creada',
            description: `Tour: ${title}`,
            time: formatDistanceToNow(new Date(createdAt), {
              addSuffix: true,
              locale: es
            }),
            color: 'bg-green-500'
          });
        });

        const bookingsResponse = await apiClient.getBookings<{ data?: any[] }>();
        const bookings = Array.isArray(bookingsResponse?.data) ? bookingsResponse.data : (Array.isArray(bookingsResponse as any) ? (bookingsResponse as any) : []);

        bookings?.slice(0, 3).forEach((booking: any) => {
          allActivities.push({
            id: String(booking.id),
            type: 'booking',
            title: 'Reserva realizada',
            description: `Reserva para ${booking.participants || booking.number_of_people || 1} personas`,
            time: formatDistanceToNow(new Date(booking.created_at), {
              addSuffix: true,
              locale: es
            }),
            color: 'bg-blue-500'
          });
        });

        const reviewsResponse = await apiClient.getMyReviews<{ data?: any[] }>();
        const reviews = Array.isArray(reviewsResponse?.data) ? reviewsResponse.data : (Array.isArray(reviewsResponse as any) ? (reviewsResponse as any) : []);

        reviews?.slice(0, 3).forEach((review: any) => {
          allActivities.push({
            id: String(review.id),
            type: 'review',
            title: 'Reseña publicada',
            description: `Calificaste un tour con ${review.rating} estrellas`,
            time: formatDistanceToNow(new Date(review.created_at), {
              addSuffix: true,
              locale: es
            }),
            color: 'bg-yellow-500'
          });
        });

        allActivities.sort((a, b) => {
          return a.time > b.time ? -1 : 1;
        });

        setActivities(allActivities.slice(0, 5));
      } catch (error) {
        console.error('Error fetching user activity:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserActivity();
  }, [user]);

  return { activities, loading };
};
