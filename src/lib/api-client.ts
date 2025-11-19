const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Tours endpoints
  async getTours() {
    return this.request<{ data: any[] }>('/tours');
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
}

export const apiClient = new ApiClient(API_URL);
