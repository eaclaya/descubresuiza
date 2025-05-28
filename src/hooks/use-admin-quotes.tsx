
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from "@/integrations/supabase/client";

export interface AdminQuote {
  id: string;
  user_id: string;
  contact_form_id?: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  valid_until?: string;
  status: string;
  stripe_session_id?: string;
  payment_url?: string;
  created_at: string;
  updated_at: string;
  created_by?: string;
}

export function useAdminQuotes() {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-quotes"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("admin_quotes")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  const createQuote = useMutation({
    mutationFn: async (quote: Omit<AdminQuote, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from("admin_quotes")
        .insert(quote)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-quotes"] });
    },
  });

  const updateQuote = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<AdminQuote> }) => {
      const { data, error } = await supabase
        .from("admin_quotes")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-quotes"] });
    },
  });

  return {
    quotes: data as AdminQuote[] || [],
    isLoading,
    error,
    createQuote,
    updateQuote,
  };
}
