
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/components/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { apiClient } from '@/lib/api-client';

export interface Quote {
  id: string;
  tour_id?: string;
  status: string;
  requested_at: string;
  response?: string;
  price?: number;
  valid_until?: string;
  payment_url?: string;
  stripe_session_id?: string;
  paid: boolean;
  order_id?: string;
  tour?: {
    id: string;
    title: string;
    image_url?: string;
    location?: string;
    duration?: string;
  };
}

export const useQuotes = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Obtener quotes del usuario
  const { data: quotes = [], isLoading, error } = useQuery({
    queryKey: ['user-quotes', user?.id],
    queryFn: async () => {
      if (!user) return [];

      // The Laravel API currently exposes quote creation via /quotes.
      // Listing quotes is not implemented, so we return an empty list to keep the UI stable.
      return [];
    },
    enabled: !!user,
  });

  // Crear nueva quote
  const createQuoteMutation = useMutation({
    mutationFn: async (quoteData: {
      tour_id: string;
      user_id: string;
      status?: string;
    }) => {
      const payload = {
        customer_name: user?.name || 'Cliente',
        customer_email: user?.email || '',
        customer_phone: user?.profile?.phone || '',
        tour_interests: quoteData.tour_id,
        participants: 1,
      };

      const response = await apiClient.submitQuote(payload);
      return (response as any)?.data || response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-quotes'] });
      toast({
        title: "Cotización solicitada",
        description: "Tu solicitud de cotización ha sido enviada exitosamente.",
      });
    },
    onError: (error) => {
      console.error('Error creating quote:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo enviar la solicitud de cotización.",
      });
    },
  });

  return {
    quotes,
    isLoading,
    error: error?.message || null,
    createQuote: createQuoteMutation.mutate,
    isCreating: createQuoteMutation.isPending,
  };
};
