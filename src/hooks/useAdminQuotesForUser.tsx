
import { useQuery } from "@tanstack/react-query";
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

      // Admin quotes are managed in the Laravel backoffice now.
      return [];
    },
    enabled: !!user,
  });

  return {
    adminQuotes,
    isLoading,
    error: error?.message || null,
  };
};
