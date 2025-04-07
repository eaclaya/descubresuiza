
// Tour component types
export interface Coordinates {
  lng: number;
  lat: number;
}

export interface TourImagesProps {
  title?: string; // Making title optional since it seems to be missing in usage
  images: string[];
}

export interface ItineraryItem {
  title: string;
  description: string;
  duration: string;
}

export interface TourItineraryProps {
  items: ItineraryItem[];
}

export interface TourPlan {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  regularPrice: number;
  description: string;
  features: string[];
  popular: boolean;
  type: string;
  maxPeople: number;
}

export interface TourPricingProps {
  tourId: string;
  tourTitle: string;
  plans: TourPlan[];
}

export interface TourBookingFormProps {
  tourId: string;
  tourTitle: string;
  planId?: string;
  planName?: string;
  price?: number;
}

export interface TourMapProps {
  center: Coordinates;
  zoom: number;
  className?: string;
}
