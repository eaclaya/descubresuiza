// Laravel API Client - Replaces Supabase
// This provides a Supabase-compatible interface for the Laravel backend

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Auth token management
let authToken: string | null = null;

const getAuthToken = (): string | null => {
  if (authToken) return authToken;
  return localStorage.getItem('auth_token');
};

const setAuthToken = (token: string | null) => {
  authToken = token;
  if (token) {
    localStorage.setItem('auth_token', token);
  } else {
    localStorage.removeItem('auth_token');
  }
};

// API request helper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ data: T | null; error: any }> {
  const url = `${API_URL}${endpoint}`;
  const token = getAuthToken();

  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      const errorMessage = data?.message || data?.error || `HTTP error! status: ${response.status}`;
      const errorDetails = data?.errors || data?.error;

      return {
        data: null,
        error: {
          message: errorMessage,
          status: response.status,
          details: errorDetails,
        },
      };
    }

    return { data: data.data || data, error: null };
  } catch (error: any) {
    return { data: null, error: { message: error.message || 'Network error' } };
  }
}

// Supabase-compatible client
export const supabase = {
  auth: {
    signUp: async ({ email, password }: { email: string; password: string }) => {
      const response = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, name: email.split('@')[0] }),
      });
      if (response.data && 'token' in response.data) {
        setAuthToken((response.data as any).token);
      }
      return response;
    },

    signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
      const response = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      if (response.data && 'token' in response.data) {
        setAuthToken((response.data as any).token);
      }
      return response;
    },

    signOut: async () => {
      const response = await apiRequest('/auth/logout', { method: 'POST' });
      setAuthToken(null);
      return response;
    },

    getUser: async () => {
      return apiRequest('/auth/user', { method: 'GET' });
    },

    getSession: async () => {
      const token = getAuthToken();
      if (!token) return { data: { session: null }, error: null };
      const user = await apiRequest('/auth/user', { method: 'GET' });
      return {
        data: { session: user.data ? { access_token: token, user: user.data } : null },
        error: user.error
      };
    },

    onAuthStateChange: (callback: (event: string, session: any) => void) => {
      // Simplified implementation - check session on mount
      const checkSession = async () => {
        const { data } = await supabase.auth.getSession();
        callback('INITIAL_SESSION', data.session);
      };
      checkSession();
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
  },

  from: (table: string) => ({
    select: (columns = '*') => ({
      eq: (column: string, value: any) => apiRequest(`/${table}?${column}=${value}`),
      execute: () => apiRequest(`/${table}`),
    }),

    insert: (data: any) => apiRequest(`/${table}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

    update: (data: any) => ({
      eq: (column: string, value: any) => apiRequest(`/${table}/${value}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    }),

    delete: () => ({
      eq: (column: string, value: any) => apiRequest(`/${table}/${value}`, {
        method: 'DELETE',
      }),
    }),
  }),
};
