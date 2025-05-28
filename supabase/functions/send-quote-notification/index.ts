
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const resend = new Resend(Deno.env.get("RESEND_API_KEY") ?? "");
    const { userEmail, quote } = await req.json();

    console.log("Enviando notificación de oferta a:", userEmail);

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #dc2626, #991b1b); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">🎉 ¡Nueva Oferta Personalizada!</h1>
          <p style="margin: 10px 0 0; opacity: 0.9;">Descubre Suiza tiene algo especial para ti</p>
        </div>
        
        <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #dc2626; margin-top: 0;">${quote.title}</h2>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #475569; line-height: 1.6;">${quote.description}</p>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <div style="background: #dcfce7; color: #166534; padding: 15px; border-radius: 8px; display: inline-block;">
              <span style="font-size: 18px; font-weight: bold;">Precio especial: ${quote.currency} ${(quote.price / 100).toFixed(2)}</span>
            </div>
          </div>
          
          ${quote.valid_until ? `
            <div style="background: #fef3c7; color: #92400e; padding: 12px; border-radius: 6px; margin: 20px 0; text-align: center;">
              ⏰ Oferta válida hasta: ${new Date(quote.valid_until).toLocaleDateString('es-ES')}
            </div>
          ` : ''}
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://descubresuiza.com/dashboard?tab=quotes" 
               style="background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
              Ver Oferta y Reservar
            </a>
          </div>
          
          <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; margin-top: 30px; text-align: center; color: #64748b;">
            <p>¿Tienes preguntas? Contáctanos:</p>
            <p>📧 info@descubresuiza.com | 📱 +41 783091813</p>
            <p style="font-size: 12px; margin-top: 20px;">
              Descubre Suiza - Experiencias únicas en el corazón de Europa
            </p>
          </div>
        </div>
      </div>
    `;

    const emailRes = await resend.emails.send({
      from: "Descubre Suiza <onboarding@resend.dev>",
      to: [userEmail],
      subject: `🎉 Nueva oferta personalizada: ${quote.title}`,
      html,
    });

    if (emailRes.error) {
      console.error("Error enviando email:", emailRes.error);
      return new Response(
        JSON.stringify({ error: emailRes.error }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log("Email enviado exitosamente:", emailRes.data);

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (err) {
    console.error("Error en send-quote-notification:", err);
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : String(err) }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
