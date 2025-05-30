
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get user from JWT
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      await supabase.from('security_logs').insert({
        action: 'UNAUTHORIZED_CONTACT_ACCESS_ATTEMPT',
        details: { reason: 'No authorization header' },
        severity: 'warning'
      });

      return new Response(JSON.stringify({ error: "No authorization header" }), {
        status: 401,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const jwt = authHeader.replace("Bearer ", "");
    const { data: { user }, error: userError } = await supabase.auth.getUser(jwt);

    if (userError || !user) {
      await supabase.from('security_logs').insert({
        action: 'INVALID_TOKEN_CONTACT_ACCESS',
        details: { userError: userError?.message },
        severity: 'warning'
      });

      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Check if user has admin role using the secure user_roles table
    const { data: roleData, error: roleError } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .eq('role', 'admin')
      .single();

    if (roleError || !roleData) {
      await supabase.from('security_logs').insert({
        user_id: user.id,
        action: 'UNAUTHORIZED_CONTACT_ACCESS_ATTEMPT',
        details: { email: user.email, reason: 'No admin role' },
        severity: 'warning'
      });

      return new Response(JSON.stringify({ error: "Insufficient permissions" }), {
        status: 403,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Get form ID if specified
    const url = new URL(req.url);
    const formId = url.searchParams.get("id");
    
    // Fetch contact forms
    let query = supabase
      .from("contact_forms")
      .select("*")
      .order("created_at", { ascending: false });
      
    if (formId) {
      query = query.eq("id", formId);
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error("Error fetching contact forms:", error);
      
      await supabase.from('security_logs').insert({
        user_id: user.id,
        action: 'CONTACT_FORMS_FETCH_ERROR',
        details: { error: error.message },
        severity: 'error'
      });
      
      return new Response(JSON.stringify({ error: "Error fetching data" }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    
    // Get statistics
    const { data: stats, error: statsError } = await supabase
      .from("contact_forms")
      .select("status")
      .then(({ data, error }) => {
        if (error) return { data: null, error };
        
        const statsMap = data?.reduce((acc, form) => {
          acc[form.status] = (acc[form.status] || 0) + 1;
          return acc;
        }, {} as Record<string, number>) || {};
        
        return { data: Object.entries(statsMap).map(([status, count]) => ({ status, count })), error: null };
      });
      
    if (statsError) {
      console.error("Error fetching statistics:", statsError);
    }

    // Log successful access
    await supabase.from('security_logs').insert({
      user_id: user.id,
      action: 'CONTACT_FORMS_ACCESSED',
      details: { 
        email: user.email,
        formCount: data?.length || 0,
        specificForm: formId || null
      },
      severity: 'info'
    });

    return new Response(JSON.stringify({ 
      forms: data,
      stats: stats || []
    }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });

  } catch (err) {
    console.error("Error in get-contact-info:", err);
    
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    await supabase.from('security_logs').insert({
      action: 'CONTACT_INFO_SYSTEM_ERROR',
      details: { error: err instanceof Error ? err.message : String(err) },
      severity: 'critical'
    });
    
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
