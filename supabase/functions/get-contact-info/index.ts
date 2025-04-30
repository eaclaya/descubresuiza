
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Manejar las solicitudes CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    
    // Obtener el token de autorización
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "Falta token de autorización" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Verificar si se solicita un ID específico
    const url = new URL(req.url);
    const formId = url.searchParams.get("id");
    
    // Validar la sesión
    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace('Bearer ', '')
    );
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: "No autorizado" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Verificar si el usuario es administrador
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
      
    const isAdmin = user.user_metadata?.isAdmin === true || profile?.role === 'admin';
    
    if (!isAdmin) {
      return new Response(
        JSON.stringify({ error: "Acceso denegado" }),
        {
          status: 403,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Obtener formularios de contacto
    let query = supabase
      .from("contact_forms")
      .select("*")
      .order("created_at", { ascending: false });
      
    if (formId) {
      query = query.eq("id", formId);
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error("Error al obtener formularios:", error);
      return new Response(
        JSON.stringify({ error: "Error al obtener datos" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Obtener estadísticas
    const { data: stats, error: statsError } = await supabase
      .from("contact_forms")
      .select("status, count(*)")
      .group("status");
      
    if (statsError) {
      console.error("Error al obtener estadísticas:", statsError);
    }

    return new Response(
      JSON.stringify({ 
        forms: data,
        stats: stats || []
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (err) {
    console.error("Error en get-contact-info:", err);
    return new Response(
      JSON.stringify({ error: "Error interno del servidor" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
