
import { useAuth } from '@/components/AuthContext';
import { supabase } from '@/integrations/supabase/client';

export const useSecurityLogger = () => {
  const { user } = useAuth();

  const logSecurityEvent = async (
    action: string,
    details: Record<string, any> = {},
    severity: 'info' | 'warning' | 'error' | 'critical' = 'info'
  ) => {
    try {
      // Sanitize inputs to prevent XSS
      const sanitizedAction = action.replace(/[<>'"]/g, '');
      const sanitizedDetails = JSON.parse(JSON.stringify(details));
      
      // Get user agent safely
      const userAgent = navigator.userAgent.replace(/[<>'"]/g, '');
      
      await supabase.from('security_logs').insert({
        user_id: user?.id || null,
        action: sanitizedAction,
        details: sanitizedDetails,
        severity,
        user_agent: userAgent
      });
    } catch (error) {
      console.error('Failed to log security event:', error);
    }
  };

  return { logSecurityEvent };
};
