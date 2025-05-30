
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface StatusUpdateData {
  id: string;
  status: string;
  admin_notes?: string;
}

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
        action: 'UNAUTHORIZED_STATUS_UPDATE_ATTEMPT',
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
        action: 'INVALID_TOKEN_STATUS_UPDATE',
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
        action: 'UNAUTHORIZED_STATUS_UPDATE_ATTEMPT',
        details: { email: user.email, reason: 'No admin role' },
        severity: 'warning'
      });

      return new Response(JSON.stringify({ error: "Insufficient permissions" }), {
        status: 403,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Parse request data
    const statusData: StatusUpdateData = await req.json();
    
    if (!statusData.id || !statusData.status) {
      await supabase.from('security_logs').insert({
        user_id: user.id,
        action: 'INVALID_STATUS_UPDATE_DATA',
        details: { providedFields: Object.keys(statusData) },
        severity: 'warning'
      });

      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    
    // Validate status value
    const validStatuses = ['nuevo', 'en_proceso', 'completado', 'cancelado'];
    if (!validStatuses.includes(statusData.status)) {
      await supabase.from('security_logs').insert({
        user_id: user.id,
        action: 'INVALID_STATUS_VALUE',
        details: { 
          providedStatus: statusData.status,
          validStatuses 
        },
        severity: 'warning'
      });

      return new Response(JSON.stringify({ error: "Invalid status value" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    
    // Update contact form status
    const { data, error } = await supabase
      .from("contact_forms")
      .update({
        status: statusData.status,
        admin_notes: statusData.admin_notes || null,
        updated_at: new Date().toISOString()
      })
      .eq("id", statusData.id)
      .select();
      
    if (error) {
      console.error("Error updating contact status:", error);
      
      await supabase.from('security_logs').insert({
        user_id: user.id,
        action: 'CONTACT_STATUS_UPDATE_ERROR',
        details: { 
          contactId: statusData.id,
          error: error.message 
        },
        severity: 'error'
      });
      
      return new Response(JSON.stringify({ error: "Error updating status" }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Log successful update
    await supabase.from('security_logs').insert({
      user_id: user.id,
      action: 'CONTACT_STATUS_UPDATED',
      details: { 
        contactId: statusData.id,
        newStatus: statusData.status,
        hasNotes: !!statusData.admin_notes
      },
      severity: 'info'
    });

    return new Response(JSON.stringify({ 
      success: true,
      message: "Status updated successfully",
      updated: data
    }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });

  } catch (err) {
    console.error("Error in update-contact-status:", err);
    
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    await supabase.from('security_logs').insert({
      action: 'CONTACT_STATUS_SYSTEM_ERROR',
      details: { error: err instanceof Error ? err.message : String(err) },
      severity: 'critical'
    });
    
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
