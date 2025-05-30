
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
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

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error fetching session:', error);
          await logSecurityEvent('SESSION_ERROR', { error: error.message });
        }
        
        setSession(data.session);
        setUser(data.session?.user || null);
        
        if (data.session?.user) {
          await checkAdminStatus(data.session.user);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Session fetch failed:', error);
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
          await logSecurityEvent(`AUTH_${event.toUpperCase()}`, { 
            userId: session.user.id,
            email: session.user.email 
          });
        } else {
          setIsAdmin(false);
        }
        
        setLoading(false);
        
        if (event === 'SIGNED_IN') {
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
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  const checkAdminStatus = async (user: User) => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error checking admin status:', error);
        setIsAdmin(false);
      } else {
        setIsAdmin(!!data);
      }
    } catch (error) {
      console.error('Error checking admin status:', error);
      setIsAdmin(false);
    }
  };

  const logSecurityEvent = async (action: string, details: any = {}) => {
    try {
      // Sanitize user agent to prevent XSS
      const sanitizedUserAgent = navigator.userAgent.replace(/[<>'"]/g, '');
      
      await supabase.from('security_logs').insert({
        user_id: user?.id || null,
        action: action.replace(/[<>'"]/g, ''), // Sanitize action
        details: details,
        user_agent: sanitizedUserAgent
      });
    } catch (error) {
      console.error('Failed to log security event:', error);
    }
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
  };

  const validatePassword = (password: string): string | null => {
    if (!password || password.length < 8) {
      return 'La contraseña debe tener al menos 8 caracteres';
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      return 'La contraseña debe contener al menos una mayúscula, una minúscula y un número';
    }
    return null;
  };

  const signIn = async (email: string, password: string): Promise<{ error?: string }> => {
    try {
      setLoading(true);
      
      // Enhanced input validation
      const cleanEmail = email.trim().toLowerCase();
      if (!validateEmail(cleanEmail)) {
        await logSecurityEvent('LOGIN_INVALID_EMAIL', { email: cleanEmail });
        return { error: 'Email inválido' };
      }
      
      if (!password || password.length < 6) {
        await logSecurityEvent('LOGIN_WEAK_PASSWORD', { email: cleanEmail });
        return { error: 'La contraseña debe tener al menos 6 caracteres' };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        await logSecurityEvent('LOGIN_FAILED', { 
          email: cleanEmail, 
          error: 'Authentication failed',
          severity: 'warning'
        });

        if (error.message.includes('Invalid login credentials')) {
          return { error: 'Credenciales incorrectas' };
        }
        return { error: 'Error al iniciar sesión' };
      }

      setUser(data.user);
      setSession(data.session);
      
      if (data.user) {
        await checkAdminStatus(data.user);
        await logSecurityEvent('LOGIN_SUCCESS', { 
          email: cleanEmail,
          severity: 'info'
        });
      }
      
      // Only redirect to admin if user is actually an admin
      if (window.location.pathname.includes('/admin/') && !isAdmin) {
        navigate('/dashboard');
      } else if (!window.location.pathname.includes('/admin/')) {
        navigate('/dashboard');
      }
      
      return {};
    } catch (error: any) {
      await logSecurityEvent('LOGIN_ERROR', { 
        email: email.trim().toLowerCase(), 
        error: 'System error',
        severity: 'error'
      });

      const errorMessage = 'Error al iniciar sesión';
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
      
      // Enhanced input validation
      const cleanEmail = email.trim().toLowerCase();
      if (!validateEmail(cleanEmail)) {
        throw new Error('Email inválido');
      }
      
      const passwordError = validatePassword(password);
      if (passwordError) {
        throw new Error(passwordError);
      }

      // Sanitize name input
      const cleanName = name ? name.trim().replace(/[<>'"]/g, '') : '';

      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
          data: {
            name: cleanName,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        await logSecurityEvent('USER_SIGNUP', { 
          email: cleanEmail,
          hasName: !!cleanName,
          severity: 'info'
        });
        
        toast({
          title: "Registro exitoso",
          description: "Tu cuenta ha sido creada correctamente. Verifica tu correo electrónico para confirmarla.",
          duration: 5000,
        });
      }
    } catch (error: any) {
      await logSecurityEvent('SIGNUP_ERROR', { 
        email: email.trim().toLowerCase(), 
        error: error.message,
        severity: 'warning'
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
      
      if (user) {
        await logSecurityEvent('LOGOUT', { severity: 'info' });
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
