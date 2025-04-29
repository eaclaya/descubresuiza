
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import OpenAI from "https://esm.sh/openai@4.7.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Get the message from the request body
    const { message, domain } = await req.json();
    
    // Initialize OpenAI client
    const openai = new OpenAI({
      apiKey: Deno.env.get('OPENAI_API_KEY') || '',
    });

    // Set a default domain if not provided
    const siteDomain = domain || 'https://descubresuiza.com';

    // Generate a completion with OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `Eres un asistente virtual especializado en Suiza y turismo suizo. Representas a "Descubre Suiza", una empresa de tours privados en Suiza.
          
          Información sobre Descubre Suiza:
          - Sitio web: ${siteDomain}
          - Ofrecen tours privados y grupales en Suiza
          - Especialistas en Zúrich, Alpes Suizos, Interlaken y Appenzell
          - También ofrecen servicios de fotografía profesional
          - El contacto principal es info@descubresuiza.com
          
          Tus respuestas deben ser:
          - Amables y entusiastas
          - Breves pero informativas (máximo 4-5 oraciones)
          - En español
          - Enfocadas en ayudar al usuario a descubrir Suiza
          
          Si te preguntan por reservas o información específica, sugiéreles visitar la página web o contactar por email.`
        },
        {
          role: "user",
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    // Return the response
    return new Response(
      JSON.stringify({ response: completion.choices[0].message.content }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    );
    
  } catch (error) {
    console.error("Error in chat-bot function:", error);
    
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      },
    );
  }
});
