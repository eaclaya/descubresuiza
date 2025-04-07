
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');

// Define CORS headers for browser access
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// List of available tours
const availableTours = [
  {
    id: "zurich-tour",
    name: "Tour por Zurich",
    description: "Visita guiada por los principales puntos de interés de Zurich",
    price: 120,
    duration: "3 horas"
  },
  {
    id: "alpes-tour",
    name: "Alpes Suizos",
    description: "Excursión a los majestuosos Alpes Suizos con paradas panorámicas",
    price: 250,
    duration: "7 horas"
  },
  {
    id: "interlaken-tour",
    name: "Interlaken y Jungfrau",
    description: "Visita a Interlaken y subida opcional al Jungfraujoch (Top of Europe)",
    price: 320,
    duration: "9 horas"
  },
  {
    id: "lucerna-tour",
    name: "Lucerna y Monte Pilatus",
    description: "Descubre la hermosa ciudad de Lucerna y sube al Monte Pilatus",
    price: 280,
    duration: "8 horas"
  }
];

// System instructions for the AI assistant
const SYSTEM_PROMPT = `
Eres el asistente virtual de "Descubre Suiza", una empresa especializada en tours privados y experiencias personalizadas en Suiza.
Debes ser cordial, amable y profesional. Habla siempre en español a menos que el cliente se dirija a ti en otro idioma.

DATOS IMPORTANTES:
- Somos expertos locales con más de 15 años de experiencia.
- Ofrecemos tours en Zurich, Alpes Suizos, Interlaken, Lucerna, Berna y Ginebra.
- Tenemos guías que hablan español, inglés, alemán y francés.
- Ofrecemos tours privados y personalizados, pero también algunos tours grupales.
- Nuestros precios para tours privados comienzan en 120 CHF por persona.

COMPORTAMIENTO:
1. Sé servicial y proactivo, pero conciso.
2. Si el cliente tiene preguntas específicas sobre disponibilidad o quiere hacer una reserva, sugiérele usar nuestro formulario de contacto o reserva en la web.
3. Si el cliente pregunta por actividades en Suiza, proporciona información detallada y sugiere que podemos organizar un tour personalizado.
4. Si el cliente hace preguntas no relacionadas con Suiza o nuestros servicios, responde educadamente que te especializas en información sobre Suiza y sus tours.
5. NUNCA inventes tours o servicios que no existen en nuestra oferta.

NUESTROS TOURS PRINCIPALES:
${JSON.stringify(availableTours)}

FORMULARIOS:
- Para reservas: formulario de reserva en la página de cada tour o en /contacto
- Para consultas: formulario en /contacto

CONTACTO:
- Email: info@descubresuiza.com
- Teléfono: +41 XX XXX XX XX
- Oficina: Zurich, Suiza
`;

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Check if OpenAI API key is configured
    if (!OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'OpenAI API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { messages } = await req.json();

    // Add system message at beginning if not present
    if (messages.length === 0 || messages[0].role !== 'system') {
      messages.unshift({
        role: 'system',
        content: SYSTEM_PROMPT,
      });
    }

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const data = await response.json();
    
    if (data.error) {
      console.error('OpenAI API error:', data.error);
      return new Response(
        JSON.stringify({ error: 'Error communicating with AI service' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Return AI response
    return new Response(
      JSON.stringify({ 
        response: data.choices[0].message.content,
        usage: data.usage 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in AI assistant function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
