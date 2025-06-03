
import { useState, useEffect } from 'react';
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

  // Usar React Query para obtener quotes
  const { data: quotes = [], isLoading, error } = useQuery({
    queryKey: ['user-quotes', user?.id],
    queryFn: async () => {
      if (!user) return [];

      try {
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
      } catch (err) {
        console.error('Error in quotes query:', err);
        throw err;
      }
    },
    enabled: !!user,
  });

  return {
    quotes,
    isLoading,
    error: error?.message || null,
  };
};
