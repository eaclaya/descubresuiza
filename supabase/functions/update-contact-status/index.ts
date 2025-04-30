
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface StatusUpdateData {
  id: string;
  status: string;
  admin_notes?: string;
}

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

    // Analizar datos de la solicitud
    const statusData: StatusUpdateData = await req.json();
    
    if (!statusData.id || !statusData.status) {
      return new Response(
        JSON.stringify({ error: "Datos incompletos" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Actualizar el estado del formulario de contacto
    const { data, error } = await supabase
      .from("contact_forms")
      .update({
        status: statusData.status,
        admin_notes: statusData.admin_notes || null,
        updated_at: new Date().toISOString(),
        updated_by: user.id
      })
      .eq("id", statusData.id);
      
    if (error) {
      console.error("Error al actualizar estado:", error);
      return new Response(
        JSON.stringify({ error: "Error al actualizar el estado" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Estado actualizado correctamente"
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (err) {
    console.error("Error en update-contact-status:", err);
    return new Response(
      JSON.stringify({ error: "Error interno del servidor" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
