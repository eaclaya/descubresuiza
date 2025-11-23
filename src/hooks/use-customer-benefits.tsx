
import { useQuery } from "@tanstack/react-query";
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
      return [] as CustomerBenefit[];
    },
    enabled: !!user,
  });

  return {
    benefits,
    isLoading,
    error,
  };
};
