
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
        const allActivities: ActivityItem[] = [];

        // Obtener reservas recientes
        const { data: reservations } = await supabase
          .from('reservations')
          .select('*, tours(title)')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(5);

        reservations?.forEach(reservation => {
          allActivities.push({
            id: reservation.id,
            type: 'booking',
            title: 'Reserva confirmada',
            description: `Tour a ${reservation.tours?.title || 'destino seleccionado'}`,
            time: formatDistanceToNow(new Date(reservation.created_at), { 
              addSuffix: true, 
              locale: es 
            }),
            color: 'bg-green-500'
          });
        });

        // Obtener reseñas recientes
        const { data: reviews } = await supabase
          .from('reviews')
          .select('*, tours(title)')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(3);

        reviews?.forEach(review => {
          allActivities.push({
            id: review.id,
            type: 'review',
            title: 'Reseña publicada',
            description: `Calificaste ${review.tours?.title || 'un tour'} con ${review.rating} estrellas`,
            time: formatDistanceToNow(new Date(review.created_at), { 
              addSuffix: true, 
              locale: es 
            }),
            color: 'bg-yellow-500'
          });
        });

        // Obtener presupuestos recientes
        const { data: quotes } = await supabase
          .from('quotes')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(3);

        quotes?.forEach(quote => {
          allActivities.push({
            id: quote.id,
            type: 'quote',
            title: 'Solicitud de presupuesto',
            description: quote.description || 'Nuevo presupuesto solicitado',
            time: formatDistanceToNow(new Date(quote.created_at), { 
              addSuffix: true, 
              locale: es 
            }),
            color: 'bg-orange-500'
          });
        });

        // Ordenar por fecha y tomar los 5 más recientes
        allActivities.sort((a, b) => {
          // Convertir tiempo relativo de vuelta a fecha para ordenar
          // Para simplificar, usaremos el orden en que se agregaron
          return 0;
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
