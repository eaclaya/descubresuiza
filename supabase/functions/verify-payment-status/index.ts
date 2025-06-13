
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface VerifyPaymentRequest {
  quoteId: string;
  sessionId?: string;
}

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[VERIFY-PAYMENT] ${step}${detailsStr}`);
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Starting payment verification");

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

    const { quoteId, sessionId }: VerifyPaymentRequest = await req.json();

    if (!quoteId) {
      throw new Error("Quote ID is required");
    }

    // Get quote details and verify ownership
    const { data: quote, error: quoteError } = await supabaseAdmin
      .from('admin_quotes')
      .select('*')
      .eq('id', quoteId)
      .eq('user_id', userData.user.id) // Verify ownership
      .single();

    if (quoteError || !quote) {
      throw new Error("Quote not found or access denied");
    }

    logStep("Quote found and ownership verified", { quoteId, userId: userData.user.id });

    // Use session ID from parameter or from quote
    const stripeSessionId = sessionId || quote.stripe_session_id;
    
    if (!stripeSessionId) {
      throw new Error("No Stripe session ID found");
    }

    // Initialize Stripe
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Retrieve session from Stripe with expanded data
    const session = await stripe.checkout.sessions.retrieve(stripeSessionId, {
      expand: ['line_items', 'payment_intent']
    });

    logStep("Stripe session retrieved", { 
      sessionId: stripeSessionId, 
      paymentStatus: session.payment_status,
      amountTotal: session.amount_total
    });

    // Verify payment amount matches quote
    if (session.amount_total !== quote.price) {
      logStep("Payment amount mismatch", { 
        sessionAmount: session.amount_total, 
        quoteAmount: quote.price 
      });
      throw new Error("Payment amount verification failed");
    }

    if (session.payment_status === 'paid') {
      // Double-check the quote hasn't already been marked as paid
      if (quote.status === 'paid') {
        logStep("Quote already marked as paid");
        return new Response(JSON.stringify({ 
          success: true,
          status: 'paid',
          message: "Payment already verified and processed"
        }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        });
      }

      // Update quote status to paid
      const { error: updateError } = await supabaseAdmin
        .from('admin_quotes')
        .update({ 
          status: 'paid',
          updated_at: new Date().toISOString()
        })
        .eq('id', quoteId)
        .eq('user_id', userData.user.id); // Double-check ownership

      if (updateError) {
        logStep("Error updating quote status", { error: updateError });
        throw updateError;
      }

      // Create order record with proper validation
      const { error: orderError } = await supabaseAdmin
        .from('orders')
        .insert({
          user_id: userData.user.id,
          tour_name: quote.title,
          amount: quote.price,
          currency: quote.currency.toLowerCase(),
          status: 'paid',
          stripe_session_id: stripeSessionId,
          people: 1, // Default value
          created_at: new Date().toISOString()
        });

      if (orderError) {
        logStep("Error creating order", { error: orderError });
        // Don't throw here as the payment is already processed
      }

      // Create notification for user
      const { error: notificationError } = await supabaseAdmin
        .from('notifications')
        .insert({
          user_id: userData.user.id,
          title: 'Pago Procesado',
          message: `Tu pago para "${quote.title}" ha sido procesado exitosamente.`,
          type: 'success',
          created_at: new Date().toISOString()
        });

      if (notificationError) {
        logStep("Error creating notification", { error: notificationError });
      }

      // Log security event
      await supabaseAdmin.rpc('log_security_event', {
        event_user_id: userData.user.id,
        event_action: 'PAYMENT_VERIFIED',
        event_details: {
          quote_id: quoteId,
          stripe_session_id: stripeSessionId,
          amount: quote.price,
          timestamp: new Date().toISOString()
        },
        event_severity: 'info'
      });

      logStep("Payment verified and quote updated to paid");

      return new Response(JSON.stringify({ 
        success: true,
        status: 'paid',
        message: "Payment verified and processed successfully"
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    } else {
      logStep("Payment not completed yet", { status: session.payment_status });
      
      return new Response(JSON.stringify({ 
        success: true,
        status: session.payment_status,
        message: `Payment status: ${session.payment_status}`
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }
  } catch (error: any) {
    logStep("Error in verify-payment-status function", { error: error.message });
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
