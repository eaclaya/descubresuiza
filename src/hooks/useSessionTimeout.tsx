
import { useEffect, useCallback } from 'react';
import { useAuth } from '@/components/AuthContext';
import { useToast } from '@/components/ui/use-toast';

const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
const WARNING_TIME = 5 * 60 * 1000; // 5 minutes before timeout

export const useSessionTimeout = () => {
  const { user, signOut } = useAuth();
  const { toast } = useToast();

  const showWarning = useCallback(() => {
    toast({
      title: "Sesión expirando",
      description: "Tu sesión expirará en 5 minutos. Guarda tu trabajo.",
      duration: 10000,
    });
  }, [toast]);

  const handleTimeout = useCallback(async () => {
    toast({
      title: "Sesión expirada",
      description: "Tu sesión ha expirado por seguridad. Por favor, inicia sesión nuevamente.",
      duration: 5000,
    });
    await signOut();
  }, [signOut, toast]);

  useEffect(() => {
    if (!user) return;

    let warningTimer: NodeJS.Timeout;
    let timeoutTimer: NodeJS.Timeout;

    const resetTimers = () => {
      clearTimeout(warningTimer);
      clearTimeout(timeoutTimer);
      
      warningTimer = setTimeout(showWarning, SESSION_TIMEOUT - WARNING_TIME);
      timeoutTimer = setTimeout(handleTimeout, SESSION_TIMEOUT);
    };

    const handleActivity = () => {
      resetTimers();
    };

    // Set initial timers
    resetTimers();

    // Listen for user activity
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    return () => {
      clearTimeout(warningTimer);
      clearTimeout(timeoutTimer);
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
    };
  }, [user, showWarning, handleTimeout]);
};
