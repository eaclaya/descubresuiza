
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

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { quoteId, sessionId }: VerifyPaymentRequest = await req.json();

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
      .select('*')
      .eq('id', quoteId)
      .single();

    if (quoteError || !quote) {
      throw new Error("Quote not found");
    }

    // Use session ID from parameter or from quote
    const stripeSessionId = sessionId || quote.stripe_session_id;
    
    if (!stripeSessionId) {
      throw new Error("No Stripe session ID found");
    }

    // Initialize Stripe
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Retrieve session from Stripe
    const session = await stripe.checkout.sessions.retrieve(stripeSessionId);

    console.log("Session status:", session.payment_status);

    if (session.payment_status === 'paid') {
      // Update quote status to paid
      const { error: updateError } = await supabaseAdmin
        .from('admin_quotes')
        .update({ 
          status: 'paid',
          updated_at: new Date().toISOString()
        })
        .eq('id', quoteId);

      if (updateError) {
        console.error("Error updating quote status:", updateError);
        throw updateError;
      }

      // Create order record
      const { error: orderError } = await supabaseAdmin
        .from('orders')
        .insert({
          user_id: quote.user_id,
          tour_name: quote.title,
          amount: quote.price,
          currency: quote.currency.toLowerCase(),
          status: 'paid',
          stripe_session_id: stripeSessionId,
          people: 1, // Default value
          created_at: new Date().toISOString()
        });

      if (orderError) {
        console.error("Error creating order:", orderError);
        // Don't throw here as the payment is already processed
      }

      // Create notification for user
      const { error: notificationError } = await supabaseAdmin
        .from('notifications')
        .insert({
          user_id: quote.user_id,
          title: 'Pago Procesado',
          message: `Tu pago para "${quote.title}" ha sido procesado exitosamente.`,
          type: 'success',
          created_at: new Date().toISOString()
        });

      if (notificationError) {
        console.error("Error creating notification:", notificationError);
      }

      console.log("Payment verified and quote updated to paid");

      return new Response(JSON.stringify({ 
        success: true,
        status: 'paid',
        message: "Payment verified and processed successfully"
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    } else {
      console.log("Payment not completed yet, status:", session.payment_status);
      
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
    console.error("Error in verify-payment-status function:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
