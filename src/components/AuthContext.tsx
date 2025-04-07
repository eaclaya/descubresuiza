
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "@/components/ui/use-toast";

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
    // Obtener la sesión actual al cargar la página
    const getInitialSession = async () => {
      try {
        setLoading(true);
        const { data: { session: currentSession } } = await supabase.auth.getSession();
        console.log("Sesión inicial:", currentSession);
        
        if (currentSession) {
          setSession(currentSession);
          setUser(currentSession.user);
          
          // Verificar si el usuario es administrador
          if (currentSession.user) {
            const userEmail = currentSession.user.email;
            const adminStatus = userEmail === 'admin@descubresuiza.com' || 
              (userEmail?.endsWith('@admin.descubresuiza.com') ?? false);
            setIsAdmin(adminStatus);
          }
        }
      } catch (error) {
        console.error("Error al obtener la sesión inicial:", error);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();

    // Configurar el listener de cambios en el estado de autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, newSession) => {
        console.log("Evento de autenticación:", event);
        
        // Estado síncrono - Actualizar estado de sesión
        setSession(newSession);
        setUser(newSession?.user ?? null);
        
        // Verificar si el usuario es administrador
        if (newSession?.user) {
          const userEmail = newSession.user.email;
          const adminStatus = userEmail === 'admin@descubresuiza.com' || 
            (userEmail?.endsWith('@admin.descubresuiza.com') ?? false);
          setIsAdmin(adminStatus);
        } else {
          setIsAdmin(false);
        }
        
        setLoading(false);

        // Notificar al usuario sobre eventos importantes
        if (event === 'SIGNED_IN') {
          toast({
            title: "Sesión iniciada",
            description: "Has iniciado sesión correctamente"
          });
        } else if (event === 'SIGNED_OUT') {
          toast({
            title: "Sesión cerrada",
            description: "Has cerrado sesión correctamente"
          });
        } else if (event === 'PASSWORD_RECOVERY') {
          toast({
            title: "Recuperación de contraseña",
            description: "Se ha enviado un enlace para restablecer tu contraseña"
          });
        }
      }
    );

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
        options: { 
          data: metadata,
          emailRedirectTo: `${window.location.origin}/login`
        } 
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
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error("Error al cerrar sesión:", error);
        toast({
          title: "Error",
          description: "No se pudo cerrar sesión correctamente",
          variant: "destructive"
        });
      } else {
        console.log("Sesión cerrada exitosamente");
      }
    } catch (error) {
      console.error("Excepción al cerrar sesión:", error);
      toast({
        title: "Error",
        description: "Ocurrió un error al intentar cerrar sesión",
        variant: "destructive"
      });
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
      } else {
        toast({
          title: "Correo enviado",
          description: "Se ha enviado un enlace de recuperación a tu correo electrónico"
        });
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
