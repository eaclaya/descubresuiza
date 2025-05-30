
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

// Enhanced validation functions
function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
}

function validateName(name: string): boolean {
  const nameRegex = /^[a-zA-ZàáâäãåąčćęèéêëėįìíîïłńòóôöõøùúûüųūÿýżźñçčšžÀÁÂÄÃÅĄĆČĖĘÈÉÊËÌÍÎÏĮŁŃÒÓÔÖÕØÙÚÛÜŲŪŸÝŻŹÑßÇŒÆČŠŽ∂ð\s'-]{1,50}$/;
  return nameRegex.test(name);
}

function validateMessage(message: string): boolean {
  return message.length >= 10 && message.length <= 2000;
}

function sanitizeInput(input: string): string {
  return input.replace(/[<>'"]/g, '').trim();
}

function isValidUUID(str: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
}

// Rate limiting implementation
const rateLimitMap = new Map<string, number[]>();

function checkRateLimit(ip: string, maxRequests: number = 5, windowMs: number = 300000): boolean {
  const now = Date.now();
  const requests = rateLimitMap.get(ip) || [];
  
  // Remove old requests outside the window
  const validRequests = requests.filter(timestamp => now - timestamp < windowMs);
  
  if (validRequests.length >= maxRequests) {
    return false; // Rate limit exceeded
  }
  
  // Add current request
  validRequests.push(now);
  rateLimitMap.set(ip, validRequests);
  
  return true; // Within rate limit
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Get client IP for rate limiting
    const clientIP = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
    
    // Check rate limit
    if (!checkRateLimit(clientIP, 5, 300000)) {
      console.log("Rate limit exceeded for IP:", clientIP);
      
      await supabase.from('security_logs').insert({
        action: 'CONTACT_FORM_RATE_LIMIT_EXCEEDED',
        details: { ip: clientIP },
        severity: 'warning'
      });
      
      return new Response(
        JSON.stringify({ error: "Demasiadas solicitudes. Intenta de nuevo más tarde." }),
        {
          status: 429,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const formData: ContactFormData = await req.json();
    console.log("Datos de formulario recibidos:", JSON.stringify(formData, null, 2));

    // Enhanced validation
    if (!formData.nombre || !validateName(formData.nombre)) {
      await supabase.from('security_logs').insert({
        action: 'CONTACT_FORM_INVALID_NAME',
        details: { ip: clientIP, nombre: formData.nombre },
        severity: 'warning'
      });
      
      return new Response(
        JSON.stringify({ error: "Nombre inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    if (!formData.email || !validateEmail(formData.email)) {
      await supabase.from('security_logs').insert({
        action: 'CONTACT_FORM_INVALID_EMAIL',
        details: { ip: clientIP, email: formData.email },
        severity: 'warning'
      });
      
      return new Response(
        JSON.stringify({ error: "Email inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    if (!formData.mensaje || !validateMessage(formData.mensaje)) {
      await supabase.from('security_logs').insert({
        action: 'CONTACT_FORM_INVALID_MESSAGE',
        details: { ip: clientIP, messageLength: formData.mensaje?.length },
        severity: 'warning'
      });
      
      return new Response(
        JSON.stringify({ error: "Mensaje inválido" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate UUID if present
    if (formData.tour_id !== undefined && formData.tour_id !== null && formData.tour_id !== "") {
      if (!isValidUUID(formData.tour_id)) {
        console.error("Error: tour_id no es un UUID válido:", formData.tour_id);
        
        await supabase.from('security_logs').insert({
          action: 'CONTACT_FORM_INVALID_TOUR_ID',
          details: { ip: clientIP, tour_id: formData.tour_id },
          severity: 'warning'
        });
        
        return new Response(
          JSON.stringify({ error: "ID del tour inválido" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json", ...corsHeaders },
          }
        );
      }
    } else {
      formData.tour_id = null;
    }

    // Sanitize input data
    const insertData = {
      nombre: sanitizeInput(formData.nombre),
      email: sanitizeInput(formData.email),
      telefono: formData.telefono ? sanitizeInput(formData.telefono) : null,
      fecha_viaje: formData.fecha_viaje ? sanitizeInput(formData.fecha_viaje) : null,
      tour_interes: formData.tour_interes ? sanitizeInput(formData.tour_interes) : null,
      mensaje: sanitizeInput(formData.mensaje),
      num_personas: Math.min(Math.max(formData.num_personas || 1, 1), 50), // Limit between 1-50
      tour_id: formData.tour_id,
      tour_plan: formData.tour_plan ? sanitizeInput(formData.tour_plan) : null,
      status: "nuevo",
    };

    // Insert data into database
    const { data, error } = await supabase
      .from("contact_forms")
      .insert([insertData]);

    if (error) {
      console.error("Error al insertar en la base de datos:", error);
      
      await supabase.from('security_logs').insert({
        action: 'CONTACT_FORM_DATABASE_ERROR',
        details: { 
          ip: clientIP, 
          email: insertData.email,
          error: error.message 
        },
        severity: 'error'
      });
      
      return new Response(
        JSON.stringify({ error: "Error interno del servidor" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Log successful submission
    await supabase.from('security_logs').insert({
      action: 'CONTACT_FORM_SUBMITTED',
      details: { 
        ip: clientIP, 
        email: insertData.email,
        tour_id: insertData.tour_id 
      },
      severity: 'info'
    });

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
    
    // Log the error without exposing details
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    
    await supabase.from('security_logs').insert({
      action: 'CONTACT_FORM_SYSTEM_ERROR',
      details: { 
        error: err instanceof Error ? err.message : String(err) 
      },
      severity: 'critical'
    });
    
    return new Response(
      JSON.stringify({ error: "Error interno del servidor" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
