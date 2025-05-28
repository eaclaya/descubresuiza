
import { useQuery } from '@tanstack/react-query';
import { supabase } from "@/integrations/supabase/client";

export interface CustomerBenefit {
  id: string;
  user_id: string;
  benefit_type: string;
  title: string;
  description?: string;
  value?: string;
  active: boolean;
  expires_at?: string;
  created_at: string;
}

export function useCustomerBenefits() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["customer-benefits"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("customer_benefits")
        .select("*")
        .eq("active", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  return {
    benefits: data as CustomerBenefit[] || [],
    isLoading,
    error,
  };
}
