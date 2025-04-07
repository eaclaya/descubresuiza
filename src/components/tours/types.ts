
// Common types for tour components
import React from 'react';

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

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface MapStop {
  name: string;
  coordinates: Coordinates;
}

export interface ItineraryStop {
  title: string;
  description: string;
  duration: string;
  icon?: React.ReactNode;
  imageUrl?: string;
  rating?: number;
  reviewCount?: number;
  includesEntry?: boolean;
}

export interface TourItineraryProps {
  items: ItineraryStop[];
}

export interface TourMapProps {
  center: Coordinates;
  stops: MapStop[];
}
