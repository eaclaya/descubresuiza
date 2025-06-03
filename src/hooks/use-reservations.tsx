
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthContext';
import { useToast } from '@/components/ui/use-toast';

interface DashboardReservation {
  id: string;
  title: string;
  date: string;
  status: "confirmada" | "pendiente" | "cancelada" | "completada";
  location: string;
  time: string;
  people: number;
  price: number;
  image: string;
  tourId: string;
}

export const useReservations = () => {
  const [reservations, setReservations] = useState<DashboardReservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchReservations = async () => {
    if (!user) {
      setReservations([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Obtener órdenes del usuario usando las nuevas políticas RLS
      const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (ordersError) {
        console.error('Error fetching orders:', ordersError);
        throw ordersError;
      }

      // Convertir órdenes a formato de reservaciones
      const formattedReservations: DashboardReservation[] = (orders || []).map(order => ({
        id: order.id,
        title: order.tour_name || 'Tour desconocido',
        date: order.tour_date || order.created_at,
        status: mapOrderStatusToReservationStatus(order.status),
        location: order.meeting_point || 'Por confirmar',
        time: order.tour_date ? new Date(order.tour_date).toLocaleTimeString('es-ES', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }) : 'Por confirmar',
        people: order.people,
        price: order.amount / 100, // Convertir de centavos a unidades
        image: '/placeholder.svg', // Por defecto
        tourId: order.tour_id || order.id,
      }));

      setReservations(formattedReservations);
    } catch (err: any) {
      console.error('Error fetching reservations:', err);
      setError(err.message || 'Error al cargar las reservaciones');
    } finally {
      setLoading(false);
    }
  };

  const cancelReservation = async (reservationId: string) => {
    if (!user) {
      throw new Error('Usuario no autenticado');
    }

    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: 'canceled' })
        .eq('id', reservationId);

      if (error) {
        console.error('Error canceling reservation:', error);
        throw error;
      }

      toast({
        title: "Reserva cancelada",
        description: "Tu reserva ha sido cancelada exitosamente.",
      });

      // Actualizar el estado local
      setReservations(prev => 
        prev.map(res => 
          res.id === reservationId 
            ? { ...res, status: 'cancelada' as const }
            : res
        )
      );
    } catch (err: any) {
      console.error('Error canceling reservation:', err);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo cancelar la reserva. Inténtalo de nuevo.",
      });
      throw err;
    }
  };

  // Función helper para mapear estados
  const mapOrderStatusToReservationStatus = (orderStatus: string): DashboardReservation['status'] => {
    switch (orderStatus) {
      case 'completed':
        return 'completada';
      case 'confirmed':
        return 'confirmada';
      case 'canceled':
      case 'cancelled':
        return 'cancelada';
      case 'pending':
      default:
        return 'pendiente';
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [user]);

  return {
    reservations,
    loading,
    error,
    cancelReservation,
    refetch: fetchReservations,
  };
};
