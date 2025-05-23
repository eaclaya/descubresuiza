
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY") || "");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContactFormEmailData {
  email: string;
  nombre: string;
  idioma: string; // "es" o "en"
  tour_interes?: string | null;
  mensaje?: string;
}

function getEmailSubject(idioma: string): string {
  switch (idioma) {
    case "en":
      return "We have received your inquiry – Descubre Suiza";
    default:
      return "Hemos recibido tu mensaje – Descubre Suiza";
  }
}

function getEmailHtml({nombre, idioma, tour_interes, mensaje}: ContactFormEmailData): string {
  if (idioma === "en") {
    return `
      <div style="font-family: Arial,sans-serif;background-color:#f7f9fa;padding:24px">
        <div style="max-width:500px;margin:auto;background:white;border-radius:10px;box-shadow:0 0 12px #eee;padding:32px">
          <img src="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" alt="Descubre Suiza" style="width:90px;display:block;margin:0 auto 28px auto" />
          <h2 style="text-align:center;color:#d6001c;margin-top:0">Thank you, ${nombre}!</h2>
          <p>We have received your inquiry. Our team will get in touch with you as soon as possible to offer you the best experience in Switzerland.</p>
          ${ tour_interes ? `<p><b>Interested Tour:</b> ${tour_interes}</p>` : "" }
          ${ mensaje ? `<p style="border-left:3px solid #d6001c;margin:18px 0 10px 0;padding-left:12px;">${mensaje}</p>` : ""}
          <p style="margin-top:30px;font-size:17px;">Best regards,<br>Descubre Suiza Team</p>
          <hr style="margin:32px 0 16px 0;border:none;border-top:1.5px solid #eee"/>
          <p style="color:#aaa;text-align:center;font-size:13px">
            <b>Contact:</b> info@descubresuiza.com &middot; <b>WhatsApp:</b> +41 783091813
          </p>
        </div>
      </div>
    `;
  }
  // Español por defecto
  return `
    <div style="font-family: Arial,sans-serif;background-color:#f7f9fa;padding:24px">
      <div style="max-width:500px;margin:auto;background:white;border-radius:10px;box-shadow:0 0 12px #eee;padding:32px">
        <img src="https://descubresuiza.com/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" alt="Descubre Suiza" style="width:90px;display:block;margin:0 auto 28px auto" />
        <h2 style="text-align:center;color:#d6001c;margin-top:0">¡Gracias, ${nombre}!</h2>
        <p>Hemos recibido tu consulta. Nuestro equipo se pondrá en contacto contigo lo antes posible para ofrecerte la mejor experiencia en Suiza.</p>
        ${ tour_interes ? `<p><b>Tour de interés:</b> ${tour_interes}</p>` : "" }
        ${ mensaje ? `<p style="border-left:3px solid #d6001c;margin:18px 0 10px 0;padding-left:12px;">${mensaje}</p>` : ""}
        <p style="margin-top:30px;font-size:17px;">Un saludo,<br>Equipo Descubre Suiza</p>
        <hr style="margin:32px 0 16px 0;border:none;border-top:1.5px solid #eee"/>
        <p style="color:#aaa;text-align:center;font-size:13px">
          <b>Contacto:</b> info@descubresuiza.com &middot; <b>WhatsApp:</b> +41 783091813
        </p>
      </div>
    </div>
  `;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  try {
    const data: ContactFormEmailData = await req.json();

    // Validación básica de datos requeridos
    if (!data.email || !data.nombre || !data.idioma) {
      return new Response(JSON.stringify({error: "Missing fields"}), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const subject = getEmailSubject(data.idioma);
    const html = getEmailHtml(data);

    const response = await resend.emails.send({
      from: "Descubre Suiza <info@descubresuiza.com>",
      to: [data.email],
      subject,
      html
    });

    return new Response(JSON.stringify({success: true, response}), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (err) {
    return new Response(JSON.stringify({error: "Internal error", details: err instanceof Error ? err.message : String(err)}), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
