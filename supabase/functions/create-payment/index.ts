
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.0'
import Stripe from 'https://esm.sh/stripe@14.21.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { cart, email, returnUrl } = await req.json()
    
    // Initialize Stripe with the secret key
    const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
      apiVersion: '2023-10-16',
    })

    // Create Supabase client
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { auth: { persistSession: false } }
    )

    // Get user from auth header
    const authorization = req.headers.get('Authorization')
    let userId = null
    if (authorization) {
      const token = authorization.replace('Bearer ', '')
      const { data: { user }, error } = await supabaseAdmin.auth.getUser(token)
      if (!error && user) {
        userId = user.id
      }
    }

    // Create line items from cart
    const lineItems = cart.map((item: any) => ({
      price_data: {
        currency: 'chf',
        product_data: {
          name: `${item.tourTitle} - ${item.planName}`,
          description: item.date ? `Fecha: ${new Date(item.date).toLocaleDateString('es-ES')} - ${item.people} persona(s)` : undefined,
        },
        unit_amount: Math.round(item.price * 100), // Stripe expects amounts in cents
      },
      quantity: item.quantity,
    }))

    // Use the returnUrl provided by the client or fallback to a domain from the request
    const domain = returnUrl || new URL(req.headers.get('origin') || 'https://descubresuiza.com').origin;

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: 'payment',
      success_url: `${domain}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${domain}/payment-canceled`,
      customer_email: email,
      locale: 'es',
      allow_promotion_codes: true,
      currency: 'chf',
    })

    // Store order information in the database
    for (const item of cart) {
      await supabaseAdmin.from('orders').insert({
        user_id: userId,
        stripe_session_id: session.id,
        amount: Math.round(item.price * 100),
        tour_id: item.tourId,
        tour_name: item.tourTitle,
        people: item.people || 1,
        tour_date: item.date,
        status: 'pending'
      })
    }

    return new Response(
      JSON.stringify({ url: session.url }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      },
    )
  }
})
