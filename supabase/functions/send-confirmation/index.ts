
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
    // Verify JWT token
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create Supabase client to verify user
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

    const resend = new Resend(Deno.env.get('RESEND_API_KEY'));
    const { orderId } = await req.json();

    // Create Supabase admin client for data operations
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { auth: { persistSession: false } }
    );

    // Get order details
    const { data: order } = await supabaseAdmin
      .from('orders')
      .select(`
        id, 
        booking_date, 
        number_of_people, 
        total_price, 
        status, 
        tours:tour_id (
          id, 
          title, 
          description, 
          image_url
        )
      `)
      .eq('id', orderId)
      .single();

    if (!order) {
      throw new Error('Order not found');
    }

    // Get user details if available
    let userDetails = null;
    if (order.user_id) {
      const { data: user } = await supabaseAdmin
        .from('profiles')
        .select('first_name, last_name, email')
        .eq('id', order.user_id)
        .single();
      
      userDetails = user;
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

    // Format name for greeting
    const userName = userDetails?.first_name || order.customer_name.split('@')[0] || 'cliente';

    // Create Google Calendar link
    const googleCalendarUrl = createGoogleCalendarUrl(
      order.tour_name,
      new Date(order.tour_date),
      order.meeting_point,
      `Tour con Descubre Suiza: ${order.tour_name}`
    );

    // Get the actual domain from the request URL
    const domain = new URL(req.headers.get('origin') || 'https://descubresuiza.com').origin;

    // Send confirmation email
    const { data, error } = await resend.emails.send({
      from: 'Descubre Suiza <info@descubresuiza.com>',
      to: [order.customer_name],
      subject: `✅ Tu reserva para ${order.tour_name} está confirmada`,
      html: `
        <div style="font-family: 'Helvetica', sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
          <header style="background-color: #dc2626; padding: 20px; text-align: center;">
            <img src="https://descubresuiza.com/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" alt="Descubre Suiza Logo" style="width: 180px;">
          </header>
          
          <div style="padding: 30px; background-color: #ffffff;">
            <h1 style="color: #333; margin-bottom: 30px;">¡Gracias por tu reserva, ${userName}!</h1>
            
            <div style="background: #f8f8f8; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc2626;">
              <h2 style="color: #dc2626; margin-top: 0;">Detalles de tu reserva:</h2>
              <p><strong>Tour:</strong> ${order.tour_name}</p>
              <p><strong>Fecha:</strong> ${tourDate}</p>
              <p><strong>Personas:</strong> ${order.people}</p>
              <p><strong>Punto de encuentro:</strong> ${order.meeting_point}</p>
              <p><strong>Total pagado:</strong> CHF ${(order.amount / 100).toFixed(2)}</p>
            </div>

            <div style="margin: 30px 0; text-align: center;">
              <a href="${domain}/dashboard" 
                 style="background: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
                Ver mi reserva
              </a>
              
              <a href="${googleCalendarUrl}" 
                 style="background: #4285F4; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin-left: 10px; font-weight: bold;">
                Añadir al calendario
              </a>
            </div>

            <div style="background: #f0f9ff; border-radius: 8px; padding: 15px; margin-top: 20px; border-left: 4px solid #0369a1;">
              <h3 style="color: #0369a1; margin-top: 0;">Información importante:</h3>
              <ul style="padding-left: 20px; line-height: 1.5;">
                <li>Presentarse en el punto de encuentro 10 minutos antes de la hora programada.</li>
                <li>Llevar ropa y calzado cómodo adecuado para las condiciones meteorológicas.</li>
                <li>No olvides tu cámara para capturar los momentos especiales.</li>
                <li>Tu guía te estará esperando con un cartel de "Descubre Suiza".</li>
              </ul>
            </div>
            
            <p style="color: #666; margin-top: 30px;">
              Si tienes alguna pregunta sobre tu reserva, no dudes en contactarnos:
            </p>
            <p style="color: #666;">
              📱 WhatsApp: +41 XX XXX XX XX<br>
              ✉️ Email: info@descubresuiza.com
            </p>
          </div>
          
          <footer style="background-color: #f3f4f6; padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
            <p>© ${new Date().getFullYear()} Descubre Suiza. Todos los derechos reservados.</p>
            <div style="margin: 10px 0;">
              <a href="${domain}/politica-privacidad" style="color: #6b7280; margin: 0 10px;">Política de Privacidad</a>
              <a href="${domain}/terminos-condiciones" style="color: #6b7280; margin: 0 10px;">Términos y Condiciones</a>
            </div>
            <div style="margin-top: 10px;">
              <a href="https://facebook.com/descubresuiza" style="color: #6b7280; margin: 0 10px;">Facebook</a>
              <a href="https://instagram.com/descubresuiza" style="color: #6b7280; margin: 0 10px;">Instagram</a>
            </div>
          </footer>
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
      
    // Create notification for the user if logged in
    if (order.user_id) {
      await supabaseAdmin
        .from('notifications')
        .insert({
          user_id: order.user_id,
          title: 'Reserva confirmada',
          message: `Tu reserva para ${order.tour_name} ha sido confirmada`,
          type: 'success',
          link: '/dashboard',
        });
    }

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

// Función auxiliar para crear un enlace para Google Calendar
function createGoogleCalendarUrl(
  title: string,
  startTime: Date,
  location: string,
  description: string
): string {
  // Añadir 4 horas por defecto para la duración del tour
  const endTime = new Date(startTime.getTime() + 4 * 60 * 60 * 1000);
  
  // Formatear fechas para Google Calendar (formato YYYYMMDDTHHMMSSZ)
  const formatDate = (date: Date): string => {
    return date.toISOString().replace(/-|:|\.\d+/g, '');
  };
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatDate(startTime)}/${formatDate(endTime)}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(location)}&sf=true&output=xml`;
}
