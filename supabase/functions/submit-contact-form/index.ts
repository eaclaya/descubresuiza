
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Input sanitization function
const sanitizeInput = (input: string, maxLength?: number): string => {
  if (!input) return '';
  
  let sanitized = input.trim();
  
  // Apply length limit
  if (maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }
  
  // Remove potentially dangerous patterns
  sanitized = sanitized
    .replace(/javascript:/gi, '')
    .replace(/data:/gi, '')
    .replace(/vbscript:/gi, '')
    .replace(/on\w+=/gi, '');
  
  return sanitized;
};

// Validate UUID format
const isValidUUID = (uuid: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
};

// Validate email format
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[SUBMIT-CONTACT] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Starting contact form submission");

    const formData = await req.json();
    logStep("Form data received", {
      nombre: formData.nombre,
      email: formData.email,
      telefono: formData.telefono,
      fecha_viaje: formData.fecha_viaje,
      tour_interes: formData.tour_interes,
      mensaje: formData.mensaje,
      num_personas: formData.num_personas,
      tour_id: formData.tour_id,
      tour_plan: formData.tour_plan
    });

    // Input validation and sanitization
    const sanitizedData = {
      nombre: sanitizeInput(formData.nombre, 100),
      email: sanitizeInput(formData.email, 255),
      telefono: formData.telefono ? sanitizeInput(formData.telefono, 20) : null,
      fecha_viaje: formData.fecha_viaje ? sanitizeInput(formData.fecha_viaje, 50) : null,
      tour_interes: formData.tour_interes ? sanitizeInput(formData.tour_interes, 100) : null,
      mensaje: sanitizeInput(formData.mensaje, 2000),
      num_personas: parseInt(formData.num_personas) || 1,
      tour_plan: formData.tour_plan ? sanitizeInput(formData.tour_plan, 100) : null
    };

    // Validate required fields
    if (!sanitizedData.nombre || !sanitizedData.email || !sanitizedData.mensaje) {
      throw new Error("Los campos nombre, email y mensaje son obligatorios");
    }

    // Validate email format
    if (!isValidEmail(sanitizedData.email)) {
      throw new Error("Formato de email inválido");
    }

    // Validate tour_id if provided
    let tour_id = null;
    if (formData.tour_id && formData.tour_id !== 'pack') {
      if (isValidUUID(formData.tour_id)) {
        tour_id = formData.tour_id;
      } else {
        logStep("Invalid UUID format for tour_id", { tour_id: formData.tour_id });
      }
    }

    // Validate number of people
    if (sanitizedData.num_personas < 1 || sanitizedData.num_personas > 50) {
      throw new Error("Número de personas debe estar entre 1 y 50");
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Insert the contact form data
    const { data, error } = await supabase
      .from("contact_forms")
      .insert({
        nombre: sanitizedData.nombre,
        email: sanitizedData.email,
        telefono: sanitizedData.telefono,
        fecha_viaje: sanitizedData.fecha_viaje,
        tour_interes: sanitizedData.tour_interes,
        mensaje: sanitizedData.mensaje,
        num_personas: sanitizedData.num_personas,
        tour_id: tour_id,
        tour_plan: sanitizedData.tour_plan,
        status: 'pendiente'
      })
      .select()
      .single();

    if (error) {
      logStep("Database error", { error: error.message });
      throw new Error(`Error al guardar el formulario: ${error.message}`);
    }

    logStep("Contact form saved successfully", { contactId: data.id });

    // Log security event for contact form submission
    await supabase.rpc('log_security_event', {
      event_user_id: null,
      event_action: 'CONTACT_FORM_SUBMITTED',
      event_details: {
        contact_id: data.id,
        email: sanitizedData.email,
        tour_interest: sanitizedData.tour_interes,
        timestamp: new Date().toISOString(),
        user_agent: req.headers.get('User-Agent') || 'unknown'
      },
      event_severity: 'info'
    });

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Formulario enviado correctamente",
        contactId: data.id 
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    logStep("Error in submit-contact-form", { error: error.message });
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || "Error interno del servidor" 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
