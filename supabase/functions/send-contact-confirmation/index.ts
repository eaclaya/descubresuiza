
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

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

    console.log("Payload recibido en send-contact-confirmation:", JSON.stringify(payload, null, 2));

    const { email, nombre } = payload;

    if (!email || !nombre) {
      return new Response(
        JSON.stringify({ error: "Email y nombre son requeridos" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Enviar email de confirmación al cliente
    const emailRes = await resend.emails.send({
      from: "Descubre Suiza <info@descubresuiza.com>",
      to: [email],
      subject: "Hemos recibido tu consulta – Descubre Suiza",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Descubre Suiza</h1>
          </div>
          
          <div style="padding: 30px; background: white;">
            <h2 style="color: #333; margin-bottom: 20px;">¡Hola ${nombre}!</h2>
            
            <p style="font-size: 16px; line-height: 1.6; color: #555;">
              Gracias por contactarnos. Hemos recibido tu consulta y nos pondremos en contacto contigo en las próximas 24 horas.
            </p>
            
            <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; border-left: 4px solid #dc2626; margin: 25px 0;">
              <h3 style="color: #dc2626; margin: 0 0 15px 0;">¿Qué sigue ahora?</h3>
              <ul style="margin: 0; padding-left: 20px; color: #555;">
                <li>Revisaremos tu consulta personalmente</li>
                <li>Te contactaremos para entender mejor tus necesidades</li>
                <li>Te enviaremos una propuesta personalizada</li>
                <li>Coordinaremos todos los detalles de tu experiencia</li>
              </ul>
            </div>
            
            <p style="font-size: 16px; line-height: 1.6; color: #555;">
              Mientras tanto, puedes explorar nuestros tours más populares en nuestra página web o seguirnos en redes sociales para inspirarte con las maravillas de Suiza.
            </p>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            
            <p style="font-size: 14px; color: #888; line-height: 1.5;">
              Si tienes alguna pregunta urgente, no dudes en contactarnos:<br>
              📧 Email: info@descubresuiza.com<br>
              📱 WhatsApp: +41 783091813<br>
              🌐 Web: www.descubresuiza.com
            </p>
          </div>
          
          <div style="background: #f8f9fa; padding: 20px; text-align: center; border-top: 1px solid #eee;">
            <p style="margin: 0; font-size: 12px; color: #888;">
              © 2024 Descubre Suiza. Todos los derechos reservados.
            </p>
            <div style="margin: 10px 0;">
              <a href="https://facebook.com/descubresuiza" style="color: #6b7280; margin: 0 10px; text-decoration: none;">Facebook</a>
              <a href="https://instagram.com/descubresuiza" style="color: #6b7280; margin: 0 10px; text-decoration: none;">Instagram</a>
            </div>
          </div>
        </div>
      `,
    });

    if (emailRes.error) {
      console.error("Error enviando email de confirmación:", emailRes.error);
      return new Response(
        JSON.stringify({ error: emailRes.error }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, emailId: emailRes.data?.id }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (err) {
    console.error("Error en send-contact-confirmation:", err);
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : String(err) }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
