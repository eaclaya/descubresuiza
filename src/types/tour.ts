export interface TourImage {
  id: number;
  image_url: string;
  image_path: string;
  alt_text: string | null;
  width: number | null;
  height: number | null;
  file_size: number | null;
  is_primary: boolean;
  sort_order: number;
}

export interface Tour {
  id: number;
  title: string;
  slug: string;
  description: string;
  short_description: string | null;
  category: string;
  difficulty: string;
  duration_days: number;
  duration_hours: number | null;
  base_price: number;
  currency: string;
  max_participants: number;
  min_participants: number;
  is_featured: boolean;
  featured_image_url: string | null;
  images: TourImage[];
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
