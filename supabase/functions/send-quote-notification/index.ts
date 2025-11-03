
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface QuoteNotificationRequest {
  quoteId: string;
  userEmail: string;
  userName: string;
  quoteTitle: string;
  quotePrice: number;
  quoteCurrency: string;
  paymentUrl?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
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

    // Verify user is admin
    const { data: isAdmin } = await supabaseClient.rpc('is_current_user_admin');
    
    if (!isAdmin) {
      return new Response(
        JSON.stringify({ error: 'Admin access required' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { 
      quoteId, 
      userEmail, 
      userName, 
      quoteTitle, 
      quotePrice, 
      quoteCurrency,
      paymentUrl 
    }: QuoteNotificationRequest = await req.json();

    console.log("Sending quote notification to:", userEmail);

    const priceFormatted = (quotePrice / 100).toLocaleString('es-CH', {
      style: 'currency',
      currency: quoteCurrency
    });

    const emailResponse = await resend.emails.send({
      from: "Descubre Suiza <info@descubresuiza.com>",
      to: [userEmail],
      subject: `Nueva oferta personalizada: ${quoteTitle}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Descubre Suiza</h1>
          </div>
          
          <div style="padding: 30px; background: white;">
            <h2 style="color: #333; margin-bottom: 20px;">¡Hola ${userName}!</h2>
            
            <p style="font-size: 16px; line-height: 1.6; color: #555;">
              Hemos preparado una oferta personalizada especialmente para ti.
            </p>
            
            <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; border-left: 4px solid #dc2626; margin: 25px 0;">
              <h3 style="color: #dc2626; margin: 0 0 15px 0;">${quoteTitle}</h3>
              <p style="font-size: 24px; font-weight: bold; color: #333; margin: 0;">
                ${priceFormatted}
              </p>
            </div>
            
            <p style="font-size: 16px; line-height: 1.6; color: #555;">
              Esta oferta ha sido creada específicamente según tus preferencias y necesidades.
              Puedes ver todos los detalles en tu panel de usuario.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${Deno.env.get('SUPABASE_URL')?.replace('.supabase.co', '')}/dashboard?tab=admin-quotes" 
                 style="background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                Ver Oferta en Mi Dashboard
              </a>
            </div>
            
            ${paymentUrl ? `
            <div style="text-align: center; margin: 20px 0;">
              <a href="${paymentUrl}" 
                 style="background: #059669; color: white; padding: 12px 25px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                Pagar Ahora
              </a>
            </div>
            ` : ''}
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            
            <p style="font-size: 14px; color: #888; line-height: 1.5;">
              Si tienes alguna pregunta sobre esta oferta, no dudes en contactarnos:<br>
              📧 Email: info@descubresuiza.com<br>
              📱 WhatsApp: +41 783091813
            </p>
          </div>
          
          <div style="background: #f8f9fa; padding: 20px; text-align: center; border-top: 1px solid #eee;">
            <p style="margin: 0; font-size: 12px; color: #888;">
              © 2024 Descubre Suiza. Todos los derechos reservados.
            </p>
          </div>
        </div>
      `,
    });

    console.log("Quote notification sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, emailResponse }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-quote-notification function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
