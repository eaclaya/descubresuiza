
import { useEffect, useState } from 'react';
import { useAuth } from '@/components/AuthContext';
import { supabase } from '@/integrations/supabase/client';

interface SecurityConfig {
  sessionTimeout: number;
  passwordMinLength: number;
  maxLoginAttempts: number;
}

const SECURITY_CONFIG: SecurityConfig = {
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  passwordMinLength: 8,
  maxLoginAttempts: 5,
};

export const useSecureAdminAccess = () => {
  const { user, isAdmin } = useAuth();
  const [isSecure, setIsSecure] = useState(false);
  const [sessionExpiry, setSessionExpiry] = useState<number | null>(null);

  useEffect(() => {
    if (user && isAdmin) {
      const expiry = Date.now() + SECURITY_CONFIG.sessionTimeout;
      setSessionExpiry(expiry);
      setIsSecure(true);

      // Enhanced security logging for admin access
      logSecurityEvent('ADMIN_SESSION_STARTED', 'info');
    } else {
      setIsSecure(false);
      setSessionExpiry(null);
    }
  }, [user, isAdmin]);

  const logSecurityEvent = async (action: string, severity: 'info' | 'warning' | 'error') => {
    if (user) {
      try {
        await supabase.rpc('log_security_event', {
          event_user_id: user.id,
          event_action: action,
          event_details: {
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent,
            url: window.location.href,
            session_info: {
              admin_verified: isAdmin,
              session_expiry: sessionExpiry
            }
          },
          event_severity: severity
        });
      } catch (error) {
        console.error('Failed to log security event:', error);
      }
    }
  };

  const validatePasswordStrength = (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < SECURITY_CONFIG.passwordMinLength) {
      errors.push(`La contraseña debe tener al menos ${SECURITY_CONFIG.passwordMinLength} caracteres`);
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('La contraseña debe contener al menos una letra mayúscula');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('La contraseña debe contener al menos una letra minúscula');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('La contraseña debe contener al menos un número');
    }
    if (!/[^A-Za-z0-9]/.test(password)) {
      errors.push('La contraseña debe contener al menos un carácter especial');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  };

  const checkSessionValidity = (): boolean => {
    if (!sessionExpiry) return false;
    return Date.now() < sessionExpiry;
  };

  const extendSession = () => {
    if (user && isAdmin) {
      const newExpiry = Date.now() + SECURITY_CONFIG.sessionTimeout;
      setSessionExpiry(newExpiry);
      logSecurityEvent('ADMIN_SESSION_EXTENDED', 'info');
    }
  };

  return {
    isSecure,
    sessionExpiry,
    logSecurityEvent,
    validatePasswordStrength,
    checkSessionValidity,
    extendSession,
    securityConfig: SECURITY_CONFIG
  };
};
