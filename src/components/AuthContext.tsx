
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
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error('Error fetching session:', error);
      }
      
      setSession(data.session);
      setUser(data.session?.user || null);
      
      // Check if user is an admin using new role system
      if (data.session?.user) {
        checkAdminStatus(data.session.user);
      }
      
      setLoading(false);
    };

    fetchSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth event:', event);
        setSession(session);
        setUser(session?.user || null);
        
        if (session?.user) {
          checkAdminStatus(session.user);
        } else {
          setIsAdmin(false);
        }
        
        setLoading(false);
        
        // Handle auth events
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
        checkAdminStatus(data.user);
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  const checkAdminStatus = async (user: User) => {
    try {
      // Check user_roles table directly since the function isn't in types yet
      const { data, error } = await supabase
        .from('user_roles' as any)
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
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
      await supabase.from('security_logs' as any).insert({
        user_id: user?.id,
        action,
        details,
        ip_address: null, // Will be handled by database triggers
        user_agent: navigator.userAgent
      });
    } catch (error) {
      console.error('Failed to log security event:', error);
    }
  };

  const signIn = async (email: string, password: string): Promise<{ error?: string }> => {
    try {
      setLoading(true);
      
      // Input validation and sanitization
      if (!email || !email.includes('@') || email.length > 254) {
        return { error: 'Email inválido' };
      }
      
      if (!password || password.length < 6) {
        return { error: 'La contraseña debe tener al menos 6 caracteres' };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) {
        // Log failed login attempt
        await logSecurityEvent('LOGIN_FAILED', { 
          email: email.trim().toLowerCase(), 
          error: 'Authentication failed' 
        });

        // Don't expose internal error details
        if (error.message.includes('Invalid login credentials')) {
          return { error: 'Credenciales incorrectas' };
        }
        return { error: 'Error al iniciar sesión' };
      }

      setUser(data.user);
      setSession(data.session);
      
      if (data.user) {
        await checkAdminStatus(data.user);
        
        // Log successful login
        await logSecurityEvent('LOGIN_SUCCESS', { 
          email: email.trim().toLowerCase() 
        });
      }
      
      if (!window.location.pathname.includes('/admin/')) {
        navigate('/dashboard');
      }
      
      return {};
    } catch (error: any) {
      // Log failed login attempt
      await logSecurityEvent('LOGIN_FAILED', { 
        email: email.trim().toLowerCase(), 
        error: 'Authentication failed' 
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
      
      // Input validation and sanitization
      if (!email || !email.includes('@') || email.length > 254) {
        throw new Error('Email inválido');
      }
      
      if (!password || password.length < 8) {
        throw new Error('La contraseña debe tener al menos 8 caracteres');
      }

      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            name: name ? name.trim() : '',
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        toast({
          title: "Registro exitoso",
          description: "Tu cuenta ha sido creada correctamente. Verifica tu correo electrónico para confirmarla.",
          duration: 5000,
        });
      }
    } catch (error: any) {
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
      
      // Log security event
      if (user) {
        await logSecurityEvent('LOGOUT', {});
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
