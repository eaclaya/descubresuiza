
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { quoteId } = await req.json();

    if (!quoteId) {
      throw new Error("Quote ID is required");
    }

    // Initialize Supabase client with service role key
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Get quote details
    const { data: quote, error: quoteError } = await supabaseAdmin
      .from('admin_quotes')
      .select(`
        *,
        contact_forms (
          nombre,
          email
        )
      `)
      .eq('id', quoteId)
      .single();

    if (quoteError || !quote) {
      throw new Error("Quote not found");
    }

    // Initialize Stripe
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: quote.currency.toLowerCase(),
            product_data: {
              name: quote.title,
              description: quote.description,
            },
            unit_amount: quote.price, // Ya está en centavos
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${req.headers.get("origin")}/dashboard?tab=admin-quotes&payment=success`,
      cancel_url: `${req.headers.get("origin")}/dashboard?tab=admin-quotes&payment=canceled`,
      metadata: {
        quote_id: quoteId,
        user_id: quote.user_id,
      },
    });

    // Update quote with payment URL and Stripe session ID
    const { error: updateError } = await supabaseAdmin
      .from('admin_quotes')
      .update({
        payment_url: session.url,
        stripe_session_id: session.id,
        status: 'sent'
      })
      .eq('id', quoteId);

    if (updateError) {
      console.error("Error updating quote:", updateError);
    }

    console.log("Payment session created successfully for quote:", quoteId);

    return new Response(JSON.stringify({ 
      url: session.url,
      sessionId: session.id 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: any) {
    console.error("Error in create-admin-quote-payment function:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
