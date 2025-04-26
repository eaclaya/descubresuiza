
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.0';
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const resend = new Resend(Deno.env.get('RESEND_API_KEY'));
    const { orderId } = await req.json();

    // Create Supabase client
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { auth: { persistSession: false } }
    );

    // Get order details
    const { data: order } = await supabaseAdmin
      .from('orders')
      .select('*, tours(*)')
      .eq('id', orderId)
      .single();

    if (!order) {
      throw new Error('Order not found');
    }

    // Format date
    const tourDate = new Date(order.tour_date).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Send confirmation email
    const { data, error } = await resend.emails.send({
      from: 'Descubre Suiza <onboarding@resend.dev>',
      to: [order.customer_name],
      subject: `✅ Tu reserva para ${order.tour_name} está confirmada`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h1>¡Gracias por tu reserva!</h1>
          
          <div style="background: #f8f8f8; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2>Detalles de tu reserva:</h2>
            <p><strong>Tour:</strong> ${order.tour_name}</p>
            <p><strong>Fecha:</strong> ${tourDate}</p>
            <p><strong>Personas:</strong> ${order.people}</p>
            <p><strong>Punto de encuentro:</strong> ${order.meeting_point}</p>
            <p><strong>Total pagado:</strong> CHF ${(order.amount / 100).toFixed(2)}</p>
          </div>

          <div style="margin: 30px 0;">
            <a href="${req.headers.get('origin')}/dashboard" 
               style="background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Ver mi reserva
            </a>
          </div>

          <p style="color: #666; font-size: 14px;">
            Si tienes alguna pregunta, no dudes en contactarnos.
          </p>
        </div>
      `
    });

    if (error) {
      throw error;
    }

    // Update order to mark confirmation email as sent
    await supabaseAdmin
      .from('orders')
      .update({ confirmation_email_sent: true })
      .eq('id', orderId);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
});
