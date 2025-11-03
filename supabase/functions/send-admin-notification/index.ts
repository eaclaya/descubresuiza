
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const ADMIN_EMAIL = "info@descubresuiza.com";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify JWT token (admin or service role only)
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { 
        global: { headers: { Authorization: authHeader } },
        auth: { persistSession: false } 
      }
    );

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const resend = new Resend(Deno.env.get("RESEND_API_KEY") ?? "");
    const payload = await req.json();

    // Log payload para diagnóstico
    console.log("Payload recibido en send-admin-notification:", JSON.stringify(payload, null, 2));

    // Determina si es contacto o reserva
    const { type, data } = payload;

    let subject = "Nueva solicitud";
    let html = "<div>";

    if (type === "contact") {
      subject = "Nuevo formulario de contacto – Descubre Suiza";
      html += `
        <h2>Nuevo formulario de contacto</h2>
        <ul>
          <li><b>Nombre:</b> ${data.nombre}</li>
          <li><b>Email:</b> ${data.email}</li>
          ${data.telefono ? `<li><b>Teléfono:</b> ${data.telefono}</li>` : ""}
          ${data.fecha_viaje ? `<li><b>Fecha viaje:</b> ${data.fecha_viaje}</li>` : ""}
          ${data.tour_interes ? `<li><b>Tour interesado:</b> ${data.tour_interes}</li>` : ""}
          ${data.num_personas ? `<li><b>Número de personas:</b> ${data.num_personas}</li>` : ""}
          <li><b>Mensaje:</b> ${data.mensaje}</li>
        </ul>
        <p>Revisa la aplicación de admin para responder cuanto antes.</p>
      `;
    } else if (type === "order") {
      subject = "Nueva reserva realizada – Descubre Suiza";
      html += `
        <h2>Nueva reserva realizada</h2>
        <ul>
          <li><b>Nombre:</b> ${data.customer_name || "-"}</li>
          <li><b>Email:</b> ${data.customer_email || "-"}</li>
          <li><b>Tour:</b> ${data.tour_name}</li>
          <li><b>Fecha:</b> ${data.tour_date || "-"}</li>
          <li><b>Personas:</b> ${data.people}</li>
          <li><b>Total pagado:</b> CHF ${(data.amount / 100).toFixed(2)}</li>
        </ul>
        <p>Revisa el panel administrativo para más información.</p>
      `;
    } else {
      subject = "Notificación automática – Descubre Suiza";
      html += `<p>Se ha generado un nuevo evento.</p>`;
    }

    html += `<hr style="margin-top:2em"/><small>Descubre Suiza – Notificación automática</small></div>`;

    // Mejor manejo de errores de Resend
    let emailRes;
    try {
      emailRes = await resend.emails.send({
        from: "Descubre Suiza <info@descubresuiza.com>",
        to: [ADMIN_EMAIL],
        subject,
        html,
      });
    } catch (emailError) {
      console.error("Fallo en intento de envío de email de notificación:", emailError);
      return new Response(
        JSON.stringify({ error: (emailError instanceof Error ? emailError.message : JSON.stringify(emailError)) }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (emailRes.error) {
      console.error("Error enviando email (respuesta de Resend):", emailRes.error);
      return new Response(
        JSON.stringify({ error: emailRes.error }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (err) {
    console.error("Error en send-admin-notification:", err);
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : String(err) }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
