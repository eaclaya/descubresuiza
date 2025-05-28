
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface SecurityScanRequest {
  scanType?: 'full' | 'quick' | 'targeted';
  target?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'No authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: user, error: authError } = await supabaseClient.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { scanType = 'quick' }: SecurityScanRequest = await req.json();

    console.log(`Security scan initiated by ${user.user?.email}, type: ${scanType}`);

    // Ejecutar escaneo de seguridad
    const scanResults = await performSecurityScan(supabaseClient, scanType);

    // Log del escaneo
    await logSecurityScan(supabaseClient, user.user?.id, scanType, scanResults);

    return new Response(JSON.stringify({
      success: true,
      scanId: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      scanType,
      results: scanResults
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in admin-security-scan:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
};

async function performSecurityScan(supabase: any, scanType: string) {
  const results = {
    threats: [],
    vulnerabilities: [],
    suspiciousActivity: [],
    recommendations: [],
    score: 0
  };

  // Escanear usuarios sospechosos
  const suspiciousUsers = await checkSuspiciousUsers(supabase);
  results.suspiciousActivity.push(...suspiciousUsers);

  // Verificar intentos de login fallidos
  const failedLogins = await checkFailedLogins(supabase);
  results.threats.push(...failedLogins);

  // Analizar patrones de acceso
  const accessPatterns = await analyzeAccessPatterns(supabase);
  results.vulnerabilities.push(...accessPatterns);

  // Verificar configuraciones de seguridad
  const securityConfig = await checkSecurityConfig(supabase);
  results.recommendations.push(...securityConfig);

  // Calcular score de seguridad
  results.score = calculateSecurityScore(results);

  return results;
}

async function checkSuspiciousUsers(supabase: any) {
  // Simulación de detección de usuarios sospechosos
  return [
    {
      type: 'suspicious_user',
      severity: 'medium',
      description: 'Usuario con múltiples IPs en corto tiempo',
      userId: 'user_123',
      timestamp: new Date().toISOString()
    }
  ];
}

async function checkFailedLogins(supabase: any) {
  // Simulación de análisis de intentos fallidos
  return [
    {
      type: 'failed_login_attempt',
      severity: 'high',
      description: 'Múltiples intentos de login fallidos desde IP sospechosa',
      ip: '192.168.1.100',
      attempts: 15,
      timestamp: new Date().toISOString()
    }
  ];
}

async function analyzeAccessPatterns(supabase: any) {
  // Simulación de análisis de patrones
  return [
    {
      type: 'unusual_access_pattern',
      severity: 'low',
      description: 'Acceso fuera de horario habitual',
      pattern: 'night_access',
      frequency: 3
    }
  ];
}

async function checkSecurityConfig(supabase: any) {
  return [
    {
      type: 'security_recommendation',
      priority: 'high',
      description: 'Actualizar políticas de contraseñas',
      action: 'update_password_policy'
    },
    {
      type: 'security_recommendation',
      priority: 'medium',
      description: 'Habilitar autenticación de dos factores',
      action: 'enable_2fa'
    }
  ];
}

function calculateSecurityScore(results: any): number {
  let score = 100;
  
  score -= results.threats.length * 10;
  score -= results.vulnerabilities.length * 5;
  score -= results.suspiciousActivity.length * 3;
  
  return Math.max(0, score);
}

async function logSecurityScan(supabase: any, userId: string, scanType: string, results: any) {
  try {
    await supabase
      .from('security_logs')
      .insert({
        user_id: userId,
        action: 'security_scan',
        details: {
          scan_type: scanType,
          threats_found: results.threats.length,
          vulnerabilities_found: results.vulnerabilities.length,
          security_score: results.score
        },
        timestamp: new Date().toISOString()
      });
  } catch (error) {
    console.error('Error logging security scan:', error);
  }
}

serve(handler);
