import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import type { Tour as ApiTour } from "@/types/tour";

// Legacy Tour interface for backward compatibility
interface LegacyTour {
  id: string;
  title: string;
  description: string;
  price: number;
  regularPrice?: number;
  duration: string;
  features: string[];
  image_url: string;
  featured_image_url?: string;
  images?: string[];
  type?: string;
  max_people?: number;
  rating?: number;
  reviewsCount?: number;
  location?: string;
  sort_order?: number;
}

export interface TourPlans {
  [tourId: string]: {
    group: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
}

// Transform API Tour to Legacy Tour format
const transformTour = (apiTour: ApiTour): LegacyTour => {
  // Extract images URLs
  const imageUrls = apiTour.images
    ?.sort((a, b) => a.sort_order - b.sort_order)
    .map(img => img.image_url) || [];

  // Use featured image or first image or placeholder
  const mainImage = apiTour.featured_image_url || imageUrls[0] || "/placeholder.svg";

  // Format duration string
  const dayText = apiTour.duration_days > 1 ? 'días' : 'día';
  let duration = `${apiTour.duration_days} ${dayText}`;
  if (apiTour.duration_hours) {
    duration += ` (${apiTour.duration_hours} horas)`;
  }

  return {
    id: apiTour.slug,
    title: apiTour.title,
    description: apiTour.description,
    price: apiTour.base_price,
    regularPrice: apiTour.base_price,
    duration,
    features: apiTour.features || [],
    image_url: mainImage,
    featured_image_url: apiTour.featured_image_url,
    images: imageUrls.length > 0 ? imageUrls : [mainImage],
    type: apiTour.category,
    max_people: apiTour.max_participants,
    rating: 4.8, // Default rating
    reviewsCount: 100, // Default review count
    location: apiTour.title.split(':')[0].replace('Tour de ', '').trim(),
    sort_order: apiTour.sort_order,
  };
};

export const useToursDataApi = () => {
  const [tours, setTours] = useState<LegacyTour[]>([]);
  const [loading, setLoading] = useState(true);

  const tourPrices: TourPlans = {
    "zurich": {
      group: { regular: 195, discount: 170 },
      private: { regular: 850, discount: 750 },
      photoSession: { regular: 1200, discount: 1050 }
    },
    "alpes": {
      group: { regular: 250, discount: 200 },
      private: { regular: 1100, discount: 950 },
      photoSession: { regular: 1400, discount: 1250 }
    },
    "appenzell": {
      group: { regular: 205, discount: 180 },
      private: { regular: 850, discount: 750 },
      photoSession: { regular: 1200, discount: 1050 }
    },
  };

  useEffect(() => {
    const fetchTours = async () => {
      setLoading(true);

      try {
        const response = await apiClient.getTours();
        const apiTours = 'data' in response ? response.data : [];

        const transformedTours = apiTours.map(transformTour);
        setTours(transformedTours);
      } catch (error) {
        console.error("Error al cargar tours desde API:", error);
        toast.error("Error al cargar los tours desde el servidor.");
        setTours([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  return { tours, loading, tourPrices };
};
