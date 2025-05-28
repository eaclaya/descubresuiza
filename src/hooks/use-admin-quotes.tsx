
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthContext";
import { toast } from "sonner";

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
      const { data, error } = await supabase
        .from('admin_quotes')
        .select(`
          *,
          contact_forms (
            nombre,
            email,
            telefono
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as AdminQuote[];
    },
    enabled: !!user,
  });

  const createQuoteMutation = useMutation({
    mutationFn: async (quoteData: Omit<AdminQuote, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from('admin_quotes')
        .insert({
          ...quoteData,
          created_by: user?.id,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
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
      const { data, error } = await supabase
        .from('admin_quotes')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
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
      const { error } = await supabase
        .from('admin_quotes')
        .delete()
        .eq('id', id);

      if (error) throw error;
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
