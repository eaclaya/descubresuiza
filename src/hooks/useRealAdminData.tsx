
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface RealAnalytics {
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
    pendingContacts: number;
    pendingQuotes: number;
    recentOrders: Array<{
      customer_name: string;
      tour_name: string;
      created_at: string;
      status: string;
    }>;
    recentContacts: Array<{
      nombre: string;
      tour_interes: string;
      created_at: string;
      status: string;
    }>;
  };
  tours: {
    popular: Array<{
      title: string;
      reviews_count: number;
      rating: number;
    }>;
  };
  system: {
    errors: number;
    uptime: number;
    responseTime: number;
  };
}

export const useRealAdminData = () => {
  const [analytics, setAnalytics] = useState<RealAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: functionError } = await supabase.functions.invoke(
        'admin-real-analytics',
        {
          headers: {
            Authorization: `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`,
          },
        }
      );

      if (functionError) {
        throw functionError;
      }

      setAnalytics(data);
    } catch (err: any) {
      console.error('Error fetching real analytics:', err);
      setError(err.message || 'Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
    
    // Actualizar cada 30 segundos
    const interval = setInterval(fetchAnalytics, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return { analytics, loading, error, refresh: fetchAnalytics };
};
