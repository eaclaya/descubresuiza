
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

type AuthContextType = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, name?: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  signIn: async () => ({ error: 'Not implemented' }),
  signUp: async () => {},
  signOut: async () => {},
  isAdmin: false,
  refreshUser: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Enhanced function to check admin status using the secure database function
  const checkAdminStatus = async (currentUser: User) => {
    try {
      const { data, error } = await supabase.rpc('is_current_user_admin');
      
      if (error) {
        console.error('Error checking admin status:', error);
        setIsAdmin(false);
        
        // Log security event for failed admin check
        await supabase.rpc('log_security_event', {
          event_user_id: currentUser.id,
          event_action: 'ADMIN_CHECK_FAILED',
          event_details: {
            error: error.message,
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent
          },
          event_severity: 'warning'
        });
        return;
      }
      
      const adminStatus = data || false;
      setIsAdmin(adminStatus);
      
      // Log admin access for security monitoring
      if (adminStatus) {
        await supabase.rpc('log_security_event', {
          event_user_id: currentUser.id,
          event_action: 'ADMIN_ACCESS_VERIFIED',
          event_details: {
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent,
            url: window.location.href
          },
          event_severity: 'info'
        });
      }
      
    } catch (error) {
      console.error('Error in checkAdminStatus:', error);
      setIsAdmin(false);
      
      // Log critical security error
      await supabase.rpc('log_security_event', {
        event_user_id: currentUser.id,
        event_action: 'ADMIN_CHECK_CRITICAL_ERROR',
        event_details: {
          error: String(error),
          timestamp: new Date().toISOString(),
          user_agent: navigator.userAgent
        },
        event_severity: 'error'
      });
    }
  };

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error fetching session:', error);
          setLoading(false);
          return;
        }
        
        setSession(data.session);
        setUser(data.session?.user || null);
        
        // Verify admin status if user exists
        if (data.session?.user) {
          await checkAdminStatus(data.session.user);
        } else {
          setIsAdmin(false);
        }
        
      } catch (error) {
        console.error('Error in fetchSession:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth event:', event);
        setSession(session);
        setUser(session?.user || null);
        
        if (session?.user) {
          await checkAdminStatus(session.user);
        } else {
          setIsAdmin(false);
        }
        
        setLoading(false);
        
        // Enhanced auth event logging
        if (event === 'SIGNED_IN' && session?.user) {
          await supabase.rpc('log_security_event', {
            event_user_id: session.user.id,
            event_action: 'USER_SIGNED_IN',
            event_details: {
              timestamp: new Date().toISOString(),
              user_agent: navigator.userAgent,
              ip_address: 'client-side' // Will be populated by edge function if available
            },
            event_severity: 'info'
          });
          
          toast({
            title: "¡Bienvenido!",
            description: "Has iniciado sesión correctamente",
            duration: 3000,
          });
        } else if (event === 'SIGNED_OUT') {
          toast({
            title: "Sesión cerrada",
            description: "Has cerrado sesión correctamente",
            duration: 3000,
          });
          navigate('/');
        }
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, [navigate, toast]);

  const refreshUser = async () => {
    try {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      
      setUser(data.user);
      
      if (data.user) {
        await checkAdminStatus(data.user);
      } else {
        setIsAdmin(false);
      }
      
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  const signIn = async (email: string, password: string): Promise<{ error?: string }> => {
    try {
      setLoading(true);
      
      // Enhanced sign-in with security logging
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        // Log failed login attempt
        await supabase.rpc('log_security_event', {
          event_user_id: null,
          event_action: 'LOGIN_FAILED',
          event_details: {
            email: email,
            error: error.message,
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent
          },
          event_severity: 'warning'
        });
        
        return { error: error.message };
      }

      setUser(data.user);
      setSession(data.session);
      
      if (data.user) {
        await checkAdminStatus(data.user);
      }
      
      // Only navigate if not accessing admin routes (for secret admin login)
      if (!window.location.pathname.includes('/admin/')) {
        navigate('/dashboard');
      }
      
      return {};
    } catch (error: any) {
      const errorMessage = error.message || 'Error al iniciar sesión';
      
      // Log critical authentication error
      await supabase.rpc('log_security_event', {
        event_user_id: null,
        event_action: 'LOGIN_CRITICAL_ERROR',
        event_details: {
          email: email,
          error: errorMessage,
          timestamp: new Date().toISOString(),
          user_agent: navigator.userAgent
        },
        event_severity: 'error'
      });
      
      toast({
        variant: "destructive",
        title: "Error al iniciar sesión",
        description: errorMessage,
        duration: 5000,
      });
      console.error('Error signing in:', error);
      return { error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, name?: string) => {
    try {
      setLoading(true);
      
      // Enhanced sign-up with proper email redirect and security
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            name: name || '',
            first_name: name?.split(' ')[0] || '',
            last_name: name?.split(' ').slice(1).join(' ') || '',
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        // Log successful registration
        await supabase.rpc('log_security_event', {
          event_user_id: data.user.id,
          event_action: 'USER_REGISTERED',
          event_details: {
            email: email,
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent,
            needs_confirmation: !data.user.email_confirmed_at
          },
          event_severity: 'info'
        });
        
        toast({
          title: "Registro exitoso",
          description: "Tu cuenta ha sido creada correctamente. Verifica tu correo electrónico para confirmarla.",
          duration: 5000,
        });
      }
    } catch (error: any) {
      // Log registration error
      await supabase.rpc('log_security_event', {
        event_user_id: null,
        event_action: 'REGISTRATION_FAILED',
        event_details: {
          email: email,
          error: error.message,
          timestamp: new Date().toISOString(),
          user_agent: navigator.userAgent
        },
        event_severity: 'warning'
      });
      
      toast({
        variant: "destructive",
        title: "Error al registrarse",
        description: error.message,
        duration: 5000,
      });
      console.error('Error signing up:', error);
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);
      
      // Log sign out event before clearing user state
      if (user) {
        await supabase.rpc('log_security_event', {
          event_user_id: user.id,
          event_action: 'USER_SIGNED_OUT',
          event_details: {
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent
          },
          event_severity: 'info'
        });
      }
      
      await supabase.auth.signOut();
      setUser(null);
      setSession(null);
      setIsAdmin(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error al cerrar sesión",
        description: error.message,
        duration: 5000,
      });
      console.error('Error signing out:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      session, 
      loading, 
      signIn, 
      signUp, 
      signOut, 
      isAdmin,
      refreshUser 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
