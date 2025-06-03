
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthContext';
import { useToast } from '@/components/ui/use-toast';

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

      const { data, error } = await supabase
        .from('quotes')
        .select(`
          *,
          tours:tour_id (
            id,
            title,
            image_url,
            location,
            duration
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching quotes:', error);
        throw error;
      }

      return data || [];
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
      const { data, error } = await supabase
        .from('quotes')
        .insert(quoteData)
        .select()
        .single();

      if (error) throw error;
      return data;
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
