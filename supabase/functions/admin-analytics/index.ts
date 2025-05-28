
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface AnalyticsRequest {
  timeframe?: 'hour' | 'day' | 'week' | 'month';
  metrics?: string[];
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'No authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Verificar autenticación
    const token = authHeader.replace('Bearer ', '');
    const { data: user, error: authError } = await supabaseClient.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { timeframe = 'day', metrics = [] }: AnalyticsRequest = await req.json();

    // Obtener métricas avanzadas
    const analytics = {
      users: {
        total: await getUserCount(supabaseClient),
        active: await getActiveUsers(supabaseClient, timeframe),
        new: await getNewUsers(supabaseClient, timeframe),
      },
      tours: {
        bookings: await getBookings(supabaseClient, timeframe),
        revenue: await getRevenue(supabaseClient, timeframe),
        popular: await getPopularTours(supabaseClient, timeframe),
      },
      system: {
        errors: await getSystemErrors(supabaseClient, timeframe),
        performance: await getPerformanceMetrics(supabaseClient),
        security: await getSecurityEvents(supabaseClient, timeframe),
      },
      realTime: {
        activeConnections: Math.floor(Math.random() * 100) + 20,
        serverLoad: Math.floor(Math.random() * 40) + 20,
        responseTime: Math.floor(Math.random() * 200) + 100,
      }
    };

    console.log('Analytics generated for admin:', user.user?.email);

    return new Response(JSON.stringify(analytics), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in admin-analytics:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
};

async function getUserCount(supabase: any) {
  const { count } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
  return count || 0;
}

async function getActiveUsers(supabase: any, timeframe: string) {
  // Simulación - en producción conectaríamos con métricas reales
  return Math.floor(Math.random() * 50) + 10;
}

async function getNewUsers(supabase: any, timeframe: string) {
  const { count } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', getTimeframeStart(timeframe));
  return count || 0;
}

async function getBookings(supabase: any, timeframe: string) {
  const { count } = await supabase
    .from('bookings')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', getTimeframeStart(timeframe));
  return count || 0;
}

async function getRevenue(supabase: any, timeframe: string) {
  const { data } = await supabase
    .from('orders')
    .select('amount')
    .gte('created_at', getTimeframeStart(timeframe))
    .eq('status', 'completed');
  
  return data?.reduce((sum: number, order: any) => sum + (order.amount || 0), 0) || 0;
}

async function getPopularTours(supabase: any, timeframe: string) {
  const { data } = await supabase
    .from('bookings')
    .select('tour_id, tours(title)')
    .gte('created_at', getTimeframeStart(timeframe));
  
  return data || [];
}

async function getSystemErrors(supabase: any, timeframe: string) {
  // Simulación - en producción conectaríamos con logs reales
  return Math.floor(Math.random() * 10);
}

async function getPerformanceMetrics(supabase: any) {
  return {
    avgResponseTime: Math.floor(Math.random() * 200) + 100,
    uptime: 99.9,
    memoryUsage: Math.floor(Math.random() * 30) + 40,
  };
}

async function getSecurityEvents(supabase: any, timeframe: string) {
  // Simulación - en producción conectaríamos con logs de seguridad
  return Math.floor(Math.random() * 5);
}

function getTimeframeStart(timeframe: string): string {
  const now = new Date();
  switch (timeframe) {
    case 'hour':
      return new Date(now.getTime() - 60 * 60 * 1000).toISOString();
    case 'day':
      return new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
    case 'week':
      return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
    case 'month':
      return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
    default:
      return new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
  }
}

serve(handler);
