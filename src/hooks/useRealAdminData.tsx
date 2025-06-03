import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthContext';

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

      // Fetch users data
      const { data: usersData, error: usersError } = await supabase
        .from('profiles')
        .select('id, created_at');

      if (usersError) throw usersError;

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const newUsersToday = usersData?.filter(user => 
        new Date(user.created_at) >= today
      ).length || 0;

      // Calculate active users (users created in the last 30 days)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const activeUsers = usersData?.filter(user => 
        new Date(user.created_at) >= thirtyDaysAgo
      ).length || 0;

      // Fetch orders data
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('id, status, amount, customer_name, tour_name, created_at');

      if (ordersError) throw ordersError;

      const pendingOrders = ordersData?.filter(order => order.status === 'pending').length || 0;
      const completedOrders = ordersData?.filter(order => order.status === 'completed').length || 0;
      const totalRevenue = ordersData?.reduce((sum, order) => {
        if (order.status === 'completed') {
          return sum + (order.amount / 100); // Convert from cents
        }
        return sum;
      }, 0) || 0;

      // Fetch recent orders (limit 5)
      const recentOrders = ordersData
        ?.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        ?.slice(0, 5) || [];

      // Fetch contacts data
      const { data: contactsData, error: contactsError } = await supabase
        .from('contact_forms')
        .select('id, nombre, tour_interes, status, created_at');

      if (contactsError) throw contactsError;

      const pendingContacts = contactsData?.filter(contact => contact.status === 'pendiente').length || 0;
      
      const recentContacts = contactsData
        ?.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        ?.slice(0, 5) || [];

      // Fetch tours data
      const { data: toursData, error: toursError } = await supabase
        .from('tours')
        .select('id, title, rating, reviews_count')
        .order('reviews_count', { ascending: false })
        .limit(5);

      if (toursError) throw toursError;

      return {
        users: {
          total: usersData?.length || 0,
          new: newUsersToday,
          active: activeUsers,
        },
        orders: {
          total: ordersData?.length || 0,
          pending: pendingOrders,
          completed: completedOrders,
          revenue: totalRevenue,
        },
        activity: {
          recentOrders,
          recentContacts,
          pendingContacts,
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
