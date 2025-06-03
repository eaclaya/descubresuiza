
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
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
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Obtener reservaciones del usuario
  const { data: reservations = [], isLoading, error } = useQuery({
    queryKey: ['user-reservations', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data: orders, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching orders:', error);
        throw error;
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

      return formattedReservations;
    },
    enabled: !!user,
  });

  // Cancelar reservación
  const cancelReservationMutation = useMutation({
    mutationFn: async (reservationId: string) => {
      const { error } = await supabase
        .from('orders')
        .update({ status: 'canceled' })
        .eq('id', reservationId);

      if (error) throw error;
      return reservationId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-reservations'] });
      toast({
        title: "Reserva cancelada",
        description: "Tu reserva ha sido cancelada exitosamente.",
      });
    },
    onError: (error) => {
      console.error('Error canceling reservation:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo cancelar la reserva. Inténtalo de nuevo.",
      });
    },
  });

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

  return {
    reservations,
    loading: isLoading,
    error: error?.message || null,
    cancelReservation: cancelReservationMutation.mutate,
    isCanceling: cancelReservationMutation.isPending,
    refetch: () => queryClient.invalidateQueries({ queryKey: ['user-reservations'] }),
  };
};
