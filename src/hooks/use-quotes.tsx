
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from "@/integrations/supabase/client";

export interface Quote {
  id: string;
  user_id: string;
  tour_id: string;
  requested_at: string;
  response: string | null;
  price: number | null;
  status: string;
  valid_until: string | null;
  paid: boolean;
  stripe_session_id: string | null;
  order_id: string | null;
  created_at: string;
  updated_at: string;
  payment_url?: string | null;
  tour?: {
    id: string;
    title: string;
    image_url?: string;
    duration?: string;
    location?: string;
    price?: number;
  };
}

export function useQuotes() {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["quotes"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quotes")
        .select(`
          *,
          tour:tour_id (
            id, title, image_url, duration, location, price
          )
        `)
        .order("requested_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  const updateQuote = useMutation({
    mutationFn: async (args: { id: string; updates: Partial<Quote> }) => {
      const { id, updates } = args;
      const { data, error } = await supabase
        .from("quotes")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
    },
  });

  return {
    quotes: data as Quote[] || [],
    isLoading,
    error,
    updateQuote,
  };
}
