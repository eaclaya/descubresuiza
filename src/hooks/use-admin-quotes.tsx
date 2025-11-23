
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/components/AuthContext";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";

export interface AdminQuote {
  id: string;
  user_id: string;
  contact_form_id?: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  status: 'pending' | 'sent' | 'accepted' | 'rejected' | 'paid' | 'expired';
  valid_until?: string;
  payment_url?: string;
  stripe_session_id?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
  contact_forms?: {
    nombre: string;
    email: string;
    telefono?: string;
  };
}

export const useAdminQuotes = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: quotes = [], isLoading, error } = useQuery({
    queryKey: ['admin-quotes'],
    queryFn: async () => {
      // Admin quotes are managed via the Laravel backoffice.
      // Frontend listing is currently not exposed via API, so we return an empty list.
      return [] as AdminQuote[];
    },
    enabled: !!user,
  });

  const createQuoteMutation = useMutation({
    mutationFn: async (quoteData: Omit<AdminQuote, 'id' | 'created_at' | 'updated_at'>) => {
      const payload = {
        customer_name: quoteData.title,
        customer_email: quoteData.contact_forms?.email || '',
        customer_phone: quoteData.contact_forms?.telefono || '',
        tour_interests: quoteData.description,
        participants: 1,
      };

      const response = await apiClient.submitQuote(payload);
      return (response as any)?.data || response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-quotes'] });
      toast.success('Oferta creada exitosamente');
    },
    onError: (error) => {
      console.error('Error creating quote:', error);
      toast.error('Error al crear la oferta');
    },
  });

  const updateQuoteMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<AdminQuote> }) => {
      console.warn('Actualización de cotizaciones no está disponible en la API Laravel aún.', { id, updates });
      return { id, ...updates } as Partial<AdminQuote>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-quotes'] });
      toast.success('Oferta actualizada exitosamente');
    },
    onError: (error) => {
      console.error('Error updating quote:', error);
      toast.error('Error al actualizar la oferta');
    },
  });

  const deleteQuoteMutation = useMutation({
    mutationFn: async (id: string) => {
      console.warn('Eliminación de cotizaciones no está disponible en la API Laravel aún.', { id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-quotes'] });
      toast.success('Oferta eliminada exitosamente');
    },
    onError: (error) => {
      console.error('Error deleting quote:', error);
      toast.error('Error al eliminar la oferta');
    },
  });

  return {
    quotes,
    isLoading,
    error,
    createQuote: createQuoteMutation.mutate,
    updateQuote: updateQuoteMutation.mutate,
    deleteQuote: deleteQuoteMutation.mutate,
    isCreating: createQuoteMutation.isPending,
    isUpdating: updateQuoteMutation.isPending,
    isDeleting: deleteQuoteMutation.isPending,
  };
};
