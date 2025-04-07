
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

type AuthContextType = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, metadata?: any) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: any }>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Esta función configura el listener de eventos de autenticación y obtiene la sesión actual
  useEffect(() => {
    // Configurar el listener de cambios en el estado de autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, newSession) => {
        console.log("Evento de autenticación:", event);
        setSession(newSession);
        setUser(newSession?.user ?? null);
        
        // Verificar si el usuario es administrador basado en el email
        if (newSession?.user) {
          const userEmail = newSession.user.email;
          setIsAdmin(
            userEmail === 'admin@descubresuiza.com' || 
            (userEmail?.endsWith('@admin.descubresuiza.com') ?? false)
          );
        } else {
          setIsAdmin(false);
        }
        
        setLoading(false);
      }
    );

    // Obtener la sesión actual al cargar la página
    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      console.log("Sesión actual:", currentSession);
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      
      // Verificar si el usuario es administrador
      if (currentSession?.user) {
        const userEmail = currentSession.user.email;
        setIsAdmin(
          userEmail === 'admin@descubresuiza.com' || 
          (userEmail?.endsWith('@admin.descubresuiza.com') ?? false)
        );
      }
      
      setLoading(false);
    });

    // Limpiar la suscripción al desmontar el componente
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Función para iniciar sesión
  const signIn = async (email: string, password: string) => {
    try {
      console.log("Intentando iniciar sesión con:", email);
      const { error, data } = await supabase.auth.signInWithPassword({ email, password });
      
      if (error) {
        console.error("Error al iniciar sesión:", error);
        return { error };
      }
      
      console.log("Inicio de sesión exitoso:", data);
      return { error: null };
    } catch (error) {
      console.error("Excepción durante el inicio de sesión:", error);
      return { error };
    }
  };

  // Función para registrarse
  const signUp = async (email: string, password: string, metadata?: any) => {
    try {
      console.log("Intentando registrar usuario:", email);
      const { error, data } = await supabase.auth.signUp({ 
        email, 
        password, 
        options: { data: metadata } 
      });
      
      if (error) {
        console.error("Error al registrarse:", error);
        return { error };
      }
      
      console.log("Registro exitoso:", data);
      return { error: null };
    } catch (error) {
      console.error("Excepción durante el registro:", error);
      return { error };
    }
  };

  // Función para cerrar sesión
  const signOut = async () => {
    try {
      console.log("Cerrando sesión...");
      await supabase.auth.signOut();
      console.log("Sesión cerrada exitosamente");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  // Función para restablecer la contraseña
  const resetPassword = async (email: string) => {
    try {
      console.log("Solicitando restablecimiento de contraseña para:", email);
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      
      if (error) {
        console.error("Error al solicitar restablecimiento de contraseña:", error);
      }
      
      return { error };
    } catch (error) {
      console.error("Excepción durante el restablecimiento de contraseña:", error);
      return { error };
    }
  };

  // Valor del contexto que se proporcionará a los componentes hijos
  const value = {
    session,
    user,
    loading,
    isAdmin,
    signIn,
    signUp,
    signOut,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};
