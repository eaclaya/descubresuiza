
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthContext";

export interface UserAdminQuote {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  status: 'pending' | 'sent' | 'accepted' | 'rejected' | 'paid' | 'expired';
  valid_until?: string;
  payment_url?: string;
  stripe_session_id?: string;
  created_at: string;
  updated_at: string;
}

export const useAdminQuotesForUser = () => {
  const { user } = useAuth();

  const { data: adminQuotes = [], isLoading, error } = useQuery({
    queryKey: ['user-admin-quotes', user?.id],
    queryFn: async () => {
      if (!user) return [];

      try {
        const { data, error } = await supabase
          .from('admin_quotes')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching admin quotes:', error);
          throw error;
        }
        
        // Asegurar que el status tenga el tipo correcto
        return (data || []).map(quote => ({
          ...quote,
          status: quote.status as 'pending' | 'sent' | 'accepted' | 'rejected' | 'paid' | 'expired'
        }));
      } catch (err) {
        console.error('Error in admin quotes query:', err);
        throw err;
      }
    },
    enabled: !!user,
  });

  return {
    adminQuotes,
    isLoading,
    error: error?.message || null,
  };
};
