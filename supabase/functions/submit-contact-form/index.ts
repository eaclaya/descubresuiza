
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContactFormData {
  nombre: string;
  email: string;
  telefono?: string | null;
  fecha_viaje?: string | null;
  tour_interes?: string | null;
  mensaje: string;
  num_personas?: number;
  tour_id?: string | null;
  tour_plan?: string | null;
}

// Función para validar UUID
function isValidUUID(str: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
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

    // Registrar los datos recibidos para ayudar en la depuración
    console.log("Datos de formulario recibidos:", JSON.stringify(formData, null, 2));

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

    // Validar el UUID del tour si está presente
    if (formData.tour_id !== undefined && formData.tour_id !== null && formData.tour_id !== "") {
      if (!isValidUUID(formData.tour_id)) {
        console.error("Error: tour_id no es un UUID válido:", formData.tour_id);
        return new Response(
          JSON.stringify({ 
            error: "El ID del tour proporcionado no es válido", 
            invalidField: "tour_id" 
          }),
          {
            status: 400,
            headers: { "Content-Type": "application/json", ...corsHeaders },
          }
        );
      }
    } else {
      // Si tour_id está vacío, establecerlo explícitamente como null
      formData.tour_id = null;
    }

    // Preparar datos para insertar en la base de datos
    const insertData = {
      nombre: formData.nombre,
      email: formData.email,
      telefono: formData.telefono || null,
      fecha_viaje: formData.fecha_viaje || null,
      tour_interes: formData.tour_interes || null,
      mensaje: formData.mensaje,
      num_personas: formData.num_personas || 1,
      tour_id: formData.tour_id,
      tour_plan: formData.tour_plan || null,
      status: "nuevo", // Estado inicial para todos los formularios
    };

    // Insertar los datos en la tabla contact_forms
    const { data, error } = await supabase
      .from("contact_forms")
      .insert([insertData]);

    if (error) {
      console.error("Error al insertar en la base de datos:", error);
      return new Response(
        JSON.stringify({ 
          error: "Error al guardar el formulario",
          details: error.message
        }),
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
      JSON.stringify({ 
        error: "Error interno del servidor",
        details: err instanceof Error ? err.message : String(err)
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
