const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

type ContactFormPayload = {
  name: string;
  email: string;
  phone?: string | null;
  subject: string;
  message: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
};

type AuthResponse = {
  user: any;
  token: string;
};

type OrderItemPayload = {
  tour_id: number;
  tour_date: string;
  participants: number;
  participant_details?: Array<Record<string, any>>;
  special_requests?: string | null;
};

type CreateOrderPayload = {
  customer_name: string;
  customer_email: string;
  customer_phone?: string | null;
  notes?: string | null;
  items: OrderItemPayload[];
};

class ApiClient {
  private baseURL: string;
  private authToken: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  setAuthToken(token: string | null) {
    this.authToken = token;
  }

  getAuthToken() {
    return this.authToken;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const urlWithLang = this.appendLangParam(endpoint);
    const url = `${this.baseURL}${urlWithLang}`;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    };

    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }
    
    const config: RequestInit = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(url, config);
      let data: any = null;

      try {
        data = await response.json();
      } catch {
        // Ignore JSON parse errors (e.g. empty responses)
      }
      
      if (!response.ok) {
        const message =
          data?.message || data?.error || `HTTP error! status: ${response.status}`;
        throw new Error(message);
      }
      
      return data as T;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  /**
   * Ensure the lang query param is present on every request to match backend translations.
   */
  private appendLangParam(endpoint: string): string {
    const lang =
      (typeof window !== 'undefined' && window.localStorage.getItem('i18nextLng')) ||
      'es';

    try {
      const temp = new URL(endpoint, 'http://localhost');
      const params = temp.searchParams;

      if (!params.has('lang')) {
        params.set('lang', lang);
      }

      const search = params.toString();
      return `${temp.pathname}${search ? `?${search}` : ''}`;
    } catch {
      // If URL parsing fails, fallback to appending manually
      const separator = endpoint.includes('?') ? '&' : '?';
      if (endpoint.includes('lang=')) {
        return endpoint;
      }
      return `${endpoint}${separator}lang=${lang}`;
    }
  }

  // Tours endpoints
  async getTours(params?: Record<string, string | number | undefined>) {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.set(key, String(value));
        }
      });
    }

    const query = searchParams.toString();
    const path = query ? `/tours?${query}` : '/tours';

    return this.request<{ data: any[]; meta?: any }>(path);
  }

  async getFeaturedTours() {
    return this.request<{ data: any[] }>('/tours/featured');
  }

  async getTour(slug: string) {
    return this.request<{ data: any }>(`/tours/${slug}`);
  }

  async getTourImages(tourId: number) {
    return this.request<{ data: any[] }>(`/tours/${tourId}/images`);
  }

  async searchTours(term: string) {
    return this.getTours({ search: term, per_page: 50 });
  }

  // Contact endpoints
  async submitContactForm<T = any>(payload: ContactFormPayload) {
    return this.request<T>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // Auth endpoints
  async login(credentials: LoginPayload) {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(payload: RegisterPayload) {
    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async logout<T = any>() {
    return this.request<T>('/auth/logout', {
      method: 'POST',
    });
  }

  async getAuthenticatedUser<T = any>() {
    return this.request<T>('/auth/user', {
      method: 'GET',
    });
  }

  // Order endpoints
  async createOrder<T = any>(payload: CreateOrderPayload) {
    return this.request<T>('/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async getOrders<T = any>(page?: number) {
    const query = page ? `?page=${page}` : '';
    return this.request<T>(`/orders${query}`, {
      method: 'GET',
    });
  }

  async getOrder<T = any>(orderNumber: string) {
    return this.request<T>(`/orders/${orderNumber}`, {
      method: 'GET',
    });
  }

  async cancelOrder<T = any>(orderNumber: string) {
    return this.request<T>(`/orders/${orderNumber}/cancel`, {
      method: 'PUT',
    });
  }

  // Guest order endpoints (no authentication required)
  async createGuestOrder<T = any>(payload: CreateOrderPayload) {
    return this.request<T>('/guest/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async getGuestOrder<T = any>(orderNumber: string, email: string) {
    return this.request<T>(`/guest/orders/${orderNumber}?email=${encodeURIComponent(email)}`, {
      method: 'GET',
    });
  }

  /**
   * Settle an order on return from Stripe Checkout. The server verifies the session
   * against Stripe, so this only confirms payments that genuinely went through.
   */
  async confirmCheckoutSession<T = any>(orderNumber: string, sessionId: string) {
    return this.request<T>(`/guest/orders/${orderNumber}/confirm-payment`, {
      method: 'POST',
      body: JSON.stringify({ session_id: sessionId }),
    });
  }

  // Booking endpoints
  async getBookings<T = any>(page?: number) {
    const query = page ? `?page=${page}` : '';
    return this.request<T>(`/bookings${query}`, { method: 'GET' });
  }

  async getBookingStats<T = any>() {
    return this.request<T>('/bookings/stats', { method: 'GET' });
  }

  // Favorites
  async getFavorites<T = any>() {
    return this.request<T>('/user-favorites', { method: 'GET' });
  }

  async addFavorite<T = any>(tourId: number) {
    return this.request<T>('/user-favorites', {
      method: 'POST',
      body: JSON.stringify({ tour_id: tourId }),
    });
  }

  async removeFavorite<T = any>(tourId: number) {
    return this.request<T>(`/user-favorites/${tourId}`, {
      method: 'DELETE',
    });
  }

  // Quotes and contact
  async submitQuote<T = any>(payload: Record<string, any>) {
    return this.request<T>('/quotes', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // Reviews
  async getMyReviews<T = any>() {
    return this.request<T>('/reviews/my-reviews', { method: 'GET' });
  }

  async submitReview<T = any>(payload: Record<string, any>) {
    return this.request<T>('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async updateReview<T = any>(id: number, payload: Record<string, any>) {
    return this.request<T>(`/reviews/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
}

export const apiClient = new ApiClient(API_URL);
