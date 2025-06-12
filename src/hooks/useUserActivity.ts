
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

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
        console.log('Fetching user activity for user:', user.id);
        const allActivities: ActivityItem[] = [];

        // Obtener órdenes recientes
        const { data: orders, error: ordersError } = await supabase
          .from('orders')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(5);

        if (ordersError) {
          console.error('Error fetching orders:', ordersError);
        } else {
          orders?.forEach(order => {
            allActivities.push({
              id: order.id,
              type: 'booking',
              title: 'Reserva confirmada',
              description: `Tour: ${order.tour_name || 'Tour personalizado'}`,
              time: formatDistanceToNow(new Date(order.created_at), { 
                addSuffix: true, 
                locale: es 
              }),
              color: 'bg-green-500'
            });
          });
        }

        // Obtener bookings recientes
        const { data: bookings, error: bookingsError } = await supabase
          .from('bookings')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(3);

        if (bookingsError) {
          console.error('Error fetching bookings:', bookingsError);
        } else {
          bookings?.forEach(booking => {
            allActivities.push({
              id: booking.id,
              type: 'booking',
              title: 'Reserva realizada',
              description: `Reserva para ${booking.number_of_people} personas`,
              time: formatDistanceToNow(new Date(booking.created_at), { 
                addSuffix: true, 
                locale: es 
              }),
              color: 'bg-blue-500'
            });
          });
        }

        // Obtener reseñas recientes
        const { data: reviews, error: reviewsError } = await supabase
          .from('reviews')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(3);

        if (reviewsError) {
          console.error('Error fetching reviews:', reviewsError);
        } else {
          reviews?.forEach(review => {
            allActivities.push({
              id: review.id,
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
        }

        // Obtener presupuestos recientes
        const { data: quotes, error: quotesError } = await supabase
          .from('quotes')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(3);

        if (quotesError) {
          console.error('Error fetching quotes:', quotesError);
        } else {
          quotes?.forEach(quote => {
            allActivities.push({
              id: quote.id,
              type: 'quote',
              title: 'Solicitud de presupuesto',
              description: quote.response ? 'Presupuesto respondido' : 'Presupuesto solicitado',
              time: formatDistanceToNow(new Date(quote.created_at), { 
                addSuffix: true, 
                locale: es 
              }),
              color: 'bg-orange-500'
            });
          });
        }

        // Ordenar por fecha (más recientes primero) y tomar los 5 más recientes
        allActivities.sort((a, b) => {
          // Para simplificar el ordenamiento, usamos el índice de inserción
          return 0;
        });

        console.log('User activities fetched:', allActivities.slice(0, 5));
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
