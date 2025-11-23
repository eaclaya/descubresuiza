import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';
import { apiClient } from '@/lib/api-client';

const TOKEN_STORAGE_KEY = 'auth_token';

type Role = {
  role: string;
};

type AuthUser = {
  id: number;
  name: string;
  email: string;
  profile?: Record<string, any> | null;
  roles?: Role[];
};

type AuthContextType = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, name?: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  refreshUser: () => Promise<void>;
};

const defaultContext: AuthContextType = {
  user: null,
  token: null,
  loading: true,
  signIn: async () => ({ error: 'Not implemented' }),
  signUp: async () => ({ error: 'Not implemented' }),
  signOut: async () => {},
  isAdmin: false,
  refreshUser: async () => {}
};

const AuthContext = createContext<AuthContextType>(defaultContext);

const getStoredToken = () => {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
};

const persistToken = (token: string | null, updateState: (value: string | null) => void) => {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
  apiClient.setAuthToken(token);
  updateState(token);
};

const hasAdminRole = (user: AuthUser | null) => {
  if (!user?.roles) return false;
  return user.roles.some((role) => role.role === 'admin' || role.role === 'super_admin');
};

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() => getStoredToken());
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const initializeUser = async () => {
      apiClient.setAuthToken(token);

      if (!token) {
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      try {
        const data = await apiClient.getAuthenticatedUser<AuthUser>();
        setUser(data);
        setIsAdmin(hasAdminRole(data));
      } catch (error) {
        persistToken(null, setToken);
        setUser(null);
        setIsAdmin(false);
        console.error('Error fetching authenticated user:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeUser();
  }, [token]);

  const signIn = async (email: string, password: string): Promise<{ error?: string }> => {
    try {
      setLoading(true);
      const data = await apiClient.login({ email, password });

      persistToken(data.token, setToken);
      setUser(data.user);
      setIsAdmin(hasAdminRole(data.user));

      toast({
        title: 'Bienvenido',
        description: 'Has iniciado sesión correctamente',
        duration: 3000
      });

      return {};
    } catch (error: any) {
      const message = error?.message || 'Error al iniciar sesión';
      return { error: message };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (
    email: string,
    password: string,
    name?: string
  ): Promise<{ error?: string }> => {
    try {
      setLoading(true);
      await apiClient.register({
        name: name || email.split('@')[0],
        email,
        password,
        password_confirmation: password
      });

      return {};
    } catch (error: any) {
      const message = error?.message || 'Error al registrarse';
      return { error: message };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      if (token) {
        await apiClient.logout();
      }
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      persistToken(null, setToken);
      setUser(null);
      setIsAdmin(false);
      toast({
        title: 'Sesión cerrada',
        description: 'Has cerrado sesión correctamente',
        duration: 3000
      });
    }
  };

  const refreshUser = async () => {
    if (!token) return;

    try {
      const data = await apiClient.getAuthenticatedUser<AuthUser>();
      setUser(data);
      setIsAdmin(hasAdminRole(data));
    } catch (error) {
      console.error('Error refreshing user:', error);
      persistToken(null, setToken);
      setUser(null);
      setIsAdmin(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        signIn,
        signUp,
        signOut,
        isAdmin,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
