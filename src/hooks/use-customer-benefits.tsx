
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthContext";

export interface CustomerBenefit {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  benefit_type: string;
  value?: string;
  active: boolean;
  expires_at?: string;
  created_at: string;
}

export const useCustomerBenefits = () => {
  const { user } = useAuth();

  const { data: benefits = [], isLoading, error } = useQuery({
    queryKey: ['customer-benefits', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('customer_benefits')
        .select('*')
        .eq('user_id', user?.id)
        .eq('active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as CustomerBenefit[];
    },
    enabled: !!user,
  });

  return {
    benefits,
    isLoading,
    error,
  };
};
