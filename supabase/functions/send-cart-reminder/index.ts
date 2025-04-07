
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CartReminderRequest {
  email: string;
  name: string;
  items: {
    tourName: string;
    price: number;
    date?: string;
  }[];
  cartId: string;
  language?: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (!RESEND_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'Resend API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { email, name, items, cartId, language = 'es' } = await req.json() as CartReminderRequest;

    if (!email || !name || !items || items.length === 0 || !cartId) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create HTML for cart items
    const itemsHtml = items.map(item => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${item.tourName}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; text-align: right;">${item.price.toFixed(2)} CHF</td>
      </tr>
    `).join('');

    // Calculate total price
    const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

    // Subject and button text based on language
    const subjectText = language === 'es' ? '¡Tu reserva está esperando!' : 'Your booking is waiting!';
    const buttonText = language === 'es' ? 'Completar Reserva' : 'Complete Booking';

    // Create email content
    const emailContent = `
      <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f9f9f9; padding: 20px; text-align: center;">
            <img src="https://descubresuiza.com/logo.png" alt="Descubre Suiza" style="max-width: 150px;">
          </div>
          
          <div style="padding: 20px;">
            <h2>${language === 'es' ? '¡Hola' : 'Hello'} ${name}!</h2>
            
            <p>${language === 'es' 
              ? 'Notamos que dejaste algunos tours en tu carrito. ¡Completa tu reserva para no perder esta oportunidad increíble!' 
              : 'We noticed you left some tours in your cart. Complete your booking to not miss this amazing opportunity!'
            }</p>
            
            <div style="background-color: #f5f5f5; border: 1px solid #e5e7eb; border-radius: 5px; padding: 15px; margin: 20px 0;">
              <h3 style="margin-top: 0;">${language === 'es' ? 'Tu selección:' : 'Your selection:'}</h3>
              
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <th style="text-align: left; padding: 10px; border-bottom: 2px solid #e5e7eb;">${language === 'es' ? 'Tour' : 'Tour'}</th>
                  <th style="text-align: right; padding: 10px; border-bottom: 2px solid #e5e7eb;">${language === 'es' ? 'Precio' : 'Price'}</th>
                </tr>
                ${itemsHtml}
                <tr>
                  <td style="padding: 10px; font-weight: bold; text-align: right;">${language === 'es' ? 'Total:' : 'Total:'}</td>
                  <td style="padding: 10px; font-weight: bold; text-align: right;">${totalPrice.toFixed(2)} CHF</td>
                </tr>
              </table>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://descubresuiza.com/carrito?id=${cartId}" style="background-color: #dc2626; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">${buttonText}</a>
            </div>
            
            <p>${language === 'es' 
              ? '¿Tienes alguna pregunta? No dudes en contactarnos en info@descubresuiza.com o por WhatsApp.' 
              : 'Have any questions? Don\'t hesitate to contact us at info@descubresuiza.com or via WhatsApp.'
            }</p>
            
            <p>${language === 'es' ? '¡Esperamos verte pronto en Suiza!' : 'We hope to see you soon in Switzerland!'}<br>
            ${language === 'es' ? 'El equipo de Descubre Suiza' : 'The Descubre Suiza Team'}</p>
          </div>
          
          <div style="background-color: #f9f9f9; padding: 20px; text-align: center; font-size: 12px; color: #777;">
            <p>© 2025 Descubre Suiza. ${language === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}</p>
            <p>
              <a href="https://descubresuiza.com/privacidad" style="color: #777; text-decoration: underline;">
                ${language === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
              </a> | 
              <a href="https://descubresuiza.com/terminos" style="color: #777; text-decoration: underline;">
                ${language === 'es' ? 'Términos y Condiciones' : 'Terms and Conditions'}
              </a>
            </p>
          </div>
        </body>
      </html>
    `;

    // Send email using Resend API
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Descubre Suiza <reservas@descubresuiza.com>',
        to: [email],
        subject: subjectText,
        html: emailContent,
      }),
    });

    const result = await response.json();
    
    return new Response(
      JSON.stringify({ success: true, result }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error sending cart reminder:', error);
    return new Response(
      JSON.stringify({ error: 'Error sending reminder email' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
