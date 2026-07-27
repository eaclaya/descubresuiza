export interface TourImage {
  id: number;
  image_url: string;
  image_path: string | null;
  alt_text: string | null;
  width: number | null;
  height: number | null;
  file_size: number | null;
  is_primary: boolean;
  sort_order: number;
}

export interface TourItinerary {
  id: number;
  day_number: number;
  title: string;
  description: string;
  activities: string[];
  meals_included: string[];
  accommodation: string | null;
}

export type PricingMode = 'per_person' | 'manual';

export interface ManualPrices {
  '1'?: number | null;
  '2'?: number | null;
  '3'?: number | null;
  '4'?: number | null;
  '5'?: number | null;
  '6'?: number | null;
  '7'?: number | null;
  '8'?: number | null;
}

export interface TourPricing {
  id: number;
  plan_type: 'group' | 'private' | 'photoSession';
  plan_type_name: string;
  pricing_mode: PricingMode;
  regular_price: number;
  discount_price: number | null;
  adult_price?: number | null;
  child_price?: number | null;
  manual_prices?: ManualPrices | null;
  discount_percentage: number | null;
  features: string[];
  description: string | null;
  allow_direct_payment?: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface Tour {
  id: number;
  title: string;
  slug: string;
  description: string;
  short_description: string | null;
  features?: string[];
  activities?: string[];
  faq?: Array<{
    question: string;
    answer: string;
  }>;
  stops?: Array<{
    title: string;
    duration?: string;
    description: string;
    includes_entry?: boolean;
  }>;
  included_services?: string[];
  not_included_services?: string[];
  category: string;
  difficulty: string;
  duration_days: number;
  duration_hours: number | null;
  base_price: number;
  currency: string;
  max_participants: number;
  min_participants: number;
  is_featured: boolean;
  sort_order: number;
  featured_image_url: string | null;
  images?: TourImage[];
  itineraries?: TourItinerary[];
  pricing?: TourPricing[];
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}
