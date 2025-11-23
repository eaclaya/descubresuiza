
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/components/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { apiClient } from '@/lib/api-client';
import type { PaginatedResponse } from '@/types/tour';

interface DashboardReservation {
  id: string;
  orderId?: number;
  title: string;
  date: string;
  status: "confirmada" | "pendiente" | "cancelada" | "completada";
  location: string;
  time: string;
  people: number;
  price: number;
  image: string;
  tourId: string;
  currency?: string;
}

interface ApiOrderTour {
  id: number;
  slug: string;
  title: string;
  featured_image_url?: string | null;
  short_description?: string | null;
}

interface ApiOrderItem {
  id: number;
  tour_date: string;
  participants: number;
  special_requests?: string | null;
  tour?: ApiOrderTour;
}

interface ApiOrder {
  id: number;
  order_number: string;
  status: string;
  payment_status?: string;
  total: number | string;
  currency: string;
  notes?: string | null;
  created_at: string;
  items?: ApiOrderItem[];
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

      const response = await apiClient.getOrders<PaginatedResponse<ApiOrder>>();
      const orders = Array.isArray(response?.data) ? response.data : [];

      const formattedReservations: DashboardReservation[] = (orders || []).map(order => {
        const firstItem = order.items?.[0];
        const tour = firstItem?.tour;
        const tourDate = firstItem?.tour_date || order.created_at;
        const image = tour?.featured_image_url || '/placeholder.svg';
        const price = typeof order.total === 'string' ? parseFloat(order.total) : order.total || 0;

        return {
          id: order.order_number || order.id.toString(),
          orderId: order.id,
          title: tour?.title || 'Tour personalizado',
          date: tourDate,
          status: mapOrderStatusToReservationStatus(order.status, order.payment_status),
          location: tour?.short_description || tour?.title || 'Por confirmar',
          time: tourDate
            ? new Date(tourDate).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
            : '09:00',
          people: firstItem?.participants || 1,
          price,
          image,
          tourId: tour?.slug || (tour?.id ? tour.id.toString() : ''),
          currency: order.currency || 'CHF',
        };
      });

      return formattedReservations;
    },
    enabled: !!user,
  });

  // Cancelar reservación
  const cancelReservationMutation = useMutation({
    mutationFn: async (reservationId: string) => {
      await apiClient.cancelOrder(reservationId);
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

  // Función helper para mapear estados basado en order status y payment status
  const mapOrderStatusToReservationStatus = (orderStatus: string, paymentStatus?: string): DashboardReservation['status'] => {
    // If payment is paid, determine status based on order status
    if (paymentStatus === 'paid') {
      switch (orderStatus) {
        case 'completed':
          return 'completada';
        case 'approved':
        case 'confirmed':
          return 'confirmada';
        case 'canceled':
        case 'cancelled':
          return 'cancelada';
        default:
          return 'confirmada'; // Paid orders are confirmed by default
      }
    }

    // Map based on order status if not paid
    switch (orderStatus) {
      case 'completed':
        return 'completada';
      case 'approved':
        return 'pendiente'; // Approved but not paid yet
      case 'confirmed':
        return 'confirmada';
      case 'canceled':
      case 'cancelled':
        return 'cancelada';
      case 'pending':
      case 'draft':
      default:
        return 'pendiente';
    }
  };

  return {
    reservations,
    loading: isLoading,
    error: error instanceof Error ? error.message : null,
    cancelReservation: cancelReservationMutation.mutate,
    isCanceling: cancelReservationMutation.isPending,
    refetch: () => queryClient.invalidateQueries({ queryKey: ['user-reservations'] }),
  };
};
