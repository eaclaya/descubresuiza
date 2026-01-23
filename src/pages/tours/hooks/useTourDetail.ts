import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api-client';
import { toast } from 'sonner';
import type { Tour as ApiTour } from '@/types/tour';

interface ManualPrices {
  '1'?: number | null;
  '2'?: number | null;
  '3'?: number | null;
  '4'?: number | null;
  '5'?: number | null;
  '6'?: number | null;
  '7'?: number | null;
  '8'?: number | null;
}

interface TourPlanOption {
  regular: number;
  discount: number;
  adultPrice?: number;
  childPrice?: number;
  pricingMode?: 'per_person' | 'manual';
  manualPrices?: ManualPrices | null;
  features?: string[];
  description?: string;
  allowDirectPayment?: boolean;
}

export interface TourDetail extends ApiTour {
  // Extended fields for tour detail page
  stops?: Array<{
    id: string;
    title: string;
    duration: string;
    description: string;
    imageUrl?: string;
    rating?: number;
    reviewCount?: number;
    includesEntry?: boolean;
  }>;
  includedServices?: string[];
  notIncludedServices?: string[];
  faq?: Array<{
    question: string;
    answer: string;
  }>;
  tripAdvisorUrl?: string;
  languages?: string[];
  activities?: string[];
  tourPlans?: {
    group?: TourPlanOption;
    private?: TourPlanOption;
    photoSession?: TourPlanOption;
  };
}

export const useTourDetail = (slug: string) => {
  const [tour, setTour] = useState<TourDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    const fetchTour = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await apiClient.getTour(slug);
        const apiTour = 'data' in response ? response.data : response;

        // Transform API tour to TourDetail format
        const transformedTour: TourDetail = {
          ...apiTour,
          // Map stops from API (if they exist), otherwise fall back to itineraries
          stops: apiTour.stops?.map((stop, idx) => ({
            id: `stop-${idx}`,
            title: stop.title,
            duration: stop.duration || '',
            description: stop.description,
            imageUrl: apiTour.images?.[idx]?.image_url,
            rating: undefined,
            reviewCount: undefined,
            includesEntry: stop.includes_entry || false,
          })) || apiTour.itineraries?.map((itinerary, idx) => ({
            id: `stop-${itinerary.id}`,
            title: itinerary.title,
            duration: `${itinerary.day_number} día${itinerary.day_number > 1 ? 's' : ''}`,
            description: itinerary.description,
            imageUrl: apiTour.images?.[idx]?.image_url,
            rating: undefined,
            reviewCount: undefined,
            includesEntry: false,
          })),
          // Map services from API
          includedServices: apiTour.included_services || [],
          notIncludedServices: apiTour.not_included_services || [],
          // Map FAQ from API
          faq: apiTour.faq || [],
          // Map activities from API
          activities: apiTour.activities || [],
          // Optional fields
          tripAdvisorUrl: undefined,
          languages: [],
          // Map pricing from API to tourPlans format for backwards compatibility
          tourPlans: apiTour.pricing?.reduce((plans, pricing) => {
            return {
              ...plans,
              [pricing.plan_type]: {
                regular: pricing.regular_price,
                discount: pricing.discount_price || pricing.regular_price,
                adultPrice: pricing.adult_price || pricing.regular_price,
                childPrice: pricing.child_price || pricing.discount_price || pricing.regular_price,
                pricingMode: pricing.pricing_mode ?? 'per_person',
                manualPrices: pricing.manual_prices ?? null,
                features: pricing.features || [],
                description: pricing.description || '',
                allowDirectPayment: pricing.allow_direct_payment ?? false,
              }
            };
          }, {}) || {},
        };

        setTour(transformedTour);
      } catch (err) {
        console.error('Error fetching tour:', err);
        setError('Error al cargar el tour');
        toast.error('No se pudo cargar la información del tour');
      } finally {
        setLoading(false);
      }
    };

    fetchTour();
  }, [slug]);

  return { tour, loading, error };
};
