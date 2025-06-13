
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CREATE-QUOTE-PAYMENT] ${step}${detailsStr}`);
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Starting quote payment creation");

    // Authenticate user
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("Authentication required");
    }

    // Initialize Supabase client with service role key
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Verify user authentication
    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(token);
    if (userError || !userData.user) {
      throw new Error("Invalid authentication token");
    }

    logStep("User authenticated", { userId: userData.user.id });

    const { quoteId } = await req.json();

    if (!quoteId) {
      throw new Error("Quote ID is required");
    }

    // Get quote details and verify ownership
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
      .eq('user_id', userData.user.id) // Verify ownership
      .single();

    if (quoteError || !quote) {
      throw new Error("Quote not found or access denied");
    }

    logStep("Quote found and ownership verified", { quoteId, userId: userData.user.id });

    // Validate quote status
    if (quote.status === 'paid') {
      throw new Error("Quote has already been paid");
    }

    if (quote.valid_until && new Date(quote.valid_until) < new Date()) {
      throw new Error("Quote has expired");
    }

    // Initialize Stripe
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Create Stripe checkout session with enhanced security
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
            unit_amount: quote.price, // Already in cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${req.headers.get("origin")}/dashboard?tab=admin-quotes&payment=success&quote_id=${quoteId}`,
      cancel_url: `${req.headers.get("origin")}/dashboard?tab=admin-quotes&payment=canceled`,
      customer_email: userData.user.email,
      metadata: {
        quote_id: quoteId,
        user_id: userData.user.id,
      },
      // Add security features
      expires_at: Math.floor(Date.now() / 1000) + (30 * 60), // 30 minutes expiry
    });

    // Update quote with payment URL and Stripe session ID
    const { error: updateError } = await supabaseAdmin
      .from('admin_quotes')
      .update({
        payment_url: session.url,
        stripe_session_id: session.id,
        status: 'sent',
        updated_at: new Date().toISOString()
      })
      .eq('id', quoteId)
      .eq('user_id', userData.user.id); // Double-check ownership

    if (updateError) {
      logStep("Error updating quote", { error: updateError });
      throw updateError;
    }

    // Log security event
    await supabaseAdmin.rpc('log_security_event', {
      event_user_id: userData.user.id,
      event_action: 'PAYMENT_SESSION_CREATED',
      event_details: {
        quote_id: quoteId,
        stripe_session_id: session.id,
        amount: quote.price,
        timestamp: new Date().toISOString()
      },
      event_severity: 'info'
    });

    logStep("Payment session created successfully", { quoteId, sessionId: session.id });

    return new Response(JSON.stringify({ 
      url: session.url,
      sessionId: session.id 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: any) {
    logStep("Error in create-admin-quote-payment function", { error: error.message });
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
