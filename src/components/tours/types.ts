
// Definición de tipos para componentes de tours
export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  coordinates: Coordinates;
}

export interface TourMapProps {
  locations: Location[];
  center?: Coordinates;
  zoom?: number;
}

export interface ItineraryStop {
  id: string;
  title: string;
  duration: string;
  description: string;
  imageUrl?: string;
  rating?: number;
  reviewCount?: number;
  includesEntry?: boolean;
}

export interface TourPlan {
  id: string;
  name: string;
  regularPrice: number;
  discountPrice: number;
  description: string;
  type: "grupal" | "privado" | "privado-foto";
  maxPeople: number;
  isPromoted?: boolean;
}

export interface TourItineraryProps {
  stops: ItineraryStop[];
}
