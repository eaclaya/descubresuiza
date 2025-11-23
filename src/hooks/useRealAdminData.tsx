import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/components/AuthContext';
import { apiClient } from '@/lib/api-client';

interface AdminAnalytics {
  users: {
    total: number;
    new: number;
    active: number;
  };
  orders: {
    total: number;
    pending: number;
    completed: number;
    revenue: number;
  };
  activity: {
    recentOrders: Array<{
      id: string;
      customer_name: string;
      tour_name: string;
      status: string;
      created_at: string;
    }>;
    recentContacts: Array<{
      id: string;
      nombre: string;
      tour_interes: string;
      status: string;
      created_at: string;
    }>;
    pendingContacts: number;
  };
  tours: {
    popular: Array<{
      id: string;
      title: string;
      rating: number;
      reviews_count: number;
    }>;
  };
}

export const useRealAdminData = () => {
  const { user, isAdmin } = useAuth();

  const { data: analytics, isLoading, error, refetch } = useQuery({
    queryKey: ['admin-analytics', user?.id],
    queryFn: async (): Promise<AdminAnalytics> => {
      if (!user || !isAdmin) {
        throw new Error('Unauthorized access');
      }

      const ordersResponse = await apiClient.getOrders<{ data?: any[] }>();
      const ordersData = Array.isArray(ordersResponse?.data) ? ordersResponse.data : (Array.isArray(ordersResponse as any) ? (ordersResponse as any) : []);

      const bookingsStats = await apiClient.getBookingStats<{ total_bookings?: number; confirmed_bookings?: number }>().catch(() => ({}));

      const pendingOrders = ordersData?.filter((order: any) => order.status === 'pending').length || 0;
      const completedOrders = ordersData?.filter((order: any) => order.status === 'completed' || order.payment_status === 'paid').length || 0;
      const totalRevenue = ordersData?.reduce((sum: number, order: any) => {
        const total = typeof order.total === 'string' ? parseFloat(order.total) : order.total || 0;
        return sum + total;
      }, 0) || 0;

      const recentOrders = ordersData
        ?.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        ?.slice(0, 5) || [];

      const toursResponse = await apiClient.getTours({ per_page: 5 });
      const toursData = Array.isArray((toursResponse as any)?.data) ? (toursResponse as any).data : [];

      return {
        users: {
          total: 0,
          new: 0,
          active: 0,
        },
        orders: {
          total: ordersData?.length || 0,
          pending: pendingOrders,
          completed: completedOrders,
          revenue: totalRevenue,
        },
        activity: {
          recentOrders,
          recentContacts: [],
          pendingContacts: (bookingsStats as any)?.pending || 0,
        },
        tours: {
          popular: toursData || [],
        },
      };
    },
    enabled: !!user && isAdmin,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const refresh = () => {
    refetch();
  };

  return {
    analytics,
    loading: isLoading,
    error: error?.message || null,
    refresh,
  };
};
