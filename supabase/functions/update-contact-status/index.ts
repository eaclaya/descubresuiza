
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
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    
    // Get authorization token
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "Missing authorization token" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Validate session using the provided token
    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace('Bearer ', '')
    );
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Use the secure database function to verify admin status
    const { data: isAdmin, error: adminError } = await supabase
      .rpc('is_current_user_admin');
      
    if (adminError || !isAdmin) {
      // Log unauthorized access attempt
      await supabase.rpc('log_security_event', {
        event_user_id: user.id,
        event_action: 'UNAUTHORIZED_ADMIN_ACCESS_ATTEMPT',
        event_details: {
          function: 'update-contact-status',
          timestamp: new Date().toISOString(),
          user_agent: req.headers.get('user-agent') || 'unknown'
        },
        event_severity: 'warning'
      });
      
      return new Response(
        JSON.stringify({ error: "Access denied - Admin privileges required" }),
        {
          status: 403,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Parse request data
    const statusData: StatusUpdateData = await req.json();
    
    if (!statusData.id || !statusData.status) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: id and status" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Update contact form status
    const { data, error } = await supabase
      .from("contact_forms")
      .update({
        status: statusData.status,
        admin_notes: statusData.admin_notes || null,
        updated_at: new Date().toISOString(),
        updated_by: user.id
      })
      .eq("id", statusData.id);
      
    if (error) {
      console.error("Error updating contact status:", error);
      
      // Log the error for security monitoring
      await supabase.rpc('log_security_event', {
        event_user_id: user.id,
        event_action: 'CONTACT_STATUS_UPDATE_ERROR',
        event_details: {
          contact_id: statusData.id,
          error: error.message,
          timestamp: new Date().toISOString()
        },
        event_severity: 'error'
      });
      
      return new Response(
        JSON.stringify({ error: "Failed to update contact status" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Log successful status update
    await supabase.rpc('log_security_event', {
      event_user_id: user.id,
      event_action: 'CONTACT_STATUS_UPDATED',
      event_details: {
        contact_id: statusData.id,
        new_status: statusData.status,
        has_admin_notes: !!statusData.admin_notes,
        timestamp: new Date().toISOString()
      },
      event_severity: 'info'
    });

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Contact status updated successfully"
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (err) {
    console.error("Error in update-contact-status:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
