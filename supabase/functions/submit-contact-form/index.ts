
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContactFormData {
  nombre: string;
  email: string;
  telefono?: string;
  fecha_viaje?: string;
  tour_interes?: string;
  mensaje: string;
  num_personas?: number;
  tour_id?: string;
  tour_plan?: string;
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

    const formData: ContactFormData = await req.json();

    // Validar los campos obligatorios
    if (!formData.nombre || !formData.email || !formData.mensaje) {
      return new Response(
        JSON.stringify({
          error: "Nombre, email y mensaje son campos obligatorios",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Insertar los datos en la tabla contact_forms
    const { data, error } = await supabase
      .from("contact_forms")
      .insert([
        {
          nombre: formData.nombre,
          email: formData.email,
          telefono: formData.telefono || null,
          fecha_viaje: formData.fecha_viaje || null,
          tour_interes: formData.tour_interes || null,
          mensaje: formData.mensaje,
          num_personas: formData.num_personas || 1,
          tour_id: formData.tour_id || null,
          tour_plan: formData.tour_plan || null,
        },
      ]);

    if (error) {
      console.error("Error al insertar en la base de datos:", error);
      return new Response(
        JSON.stringify({ error: "Error al guardar el formulario" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Formulario enviado correctamente",
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (err) {
    console.error("Error en submit-contact-form:", err);
    return new Response(
      JSON.stringify({ error: "Error interno del servidor" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
