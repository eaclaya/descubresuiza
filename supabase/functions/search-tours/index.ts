
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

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
    // Get search query from URL parameters
    const url = new URL(req.url);
    const searchQuery = url.searchParams.get("q") || "";
    
    if (!searchQuery) {
      return new Response(
        JSON.stringify({
          results: [],
          query: searchQuery,
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    console.log("Ejecutando búsqueda con término:", searchQuery);
    
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Use our advanced search function that was created in SQL
    const { data, error } = await supabase
      .rpc('search_tours', { search_term: searchQuery })
      .order('relevance', { ascending: false });

    if (error) {
      console.error("Error searching tours:", error);
      throw error;
    }

    console.log(`Búsqueda completada. Encontrados ${data?.length || 0} resultados.`);

    return new Response(
      JSON.stringify({
        results: data || [],
        query: searchQuery,
        count: data?.length || 0
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error) {
    console.error("Error in search-tours function:", error);
    return new Response(
      JSON.stringify({ 
        error: "Error processing search request",
        details: error instanceof Error ? error.message : String(error)
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
