
import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card } from "@/components/ui/card";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || 'pk.your_default_token_here';

export interface MapMarker {
  lat: number;
  lng: number;
  title: string;
  name?: string; // Added to support both title and name formats
}

export interface MapLocation {
  coordinates: [number, number];
  title: string;
}

export interface TourMapProps {
  center?: [number, number];
  markers?: MapMarker[];
  locations?: MapLocation[]; // Add this new prop to support the locations format
}

const TourMap: React.FC<TourMapProps> = ({
  center = [8.5417, 47.3769], // Default to Zurich
  markers = [],
  locations = []
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    if (!map.current) {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/outdoors-v12',
        center: center,
        zoom: 8
      });

      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
    }

    const currentMap = map.current;

    // Add markers from the markers prop
    markers.forEach((marker, index) => {
      const el = document.createElement('div');
      el.className = 'flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs font-bold shadow-lg';
      el.style.borderRadius = '50%';
      el.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';
      el.innerText = (index + 1).toString();

      const markerTitle = marker.title || marker.name || `Punto ${index + 1}`;
      
      new mapboxgl.Marker(el)
        .setLngLat([marker.lng, marker.lat])
        .setPopup(new mapboxgl.Popup({ offset: 25 })
          .setHTML(`<p class="font-medium">${markerTitle}</p>`))
        .addTo(currentMap);
    });

    // Add markers from the locations prop
    locations.forEach((location, index) => {
      const el = document.createElement('div');
      el.className = 'flex items-center justify-center w-6 h-6 bg-red-600 text-white rounded-full text-xs font-bold shadow-lg';
      el.style.borderRadius = '50%';
      el.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';
      el.innerText = (index + 1).toString();

      const [lng, lat] = location.coordinates;
      const markerTitle = location.title || `Punto ${index + 1}`;
      
      new mapboxgl.Marker(el)
        .setLngLat([lng, lat])
        .setPopup(new mapboxgl.Popup({ offset: 25 })
          .setHTML(`<p class="font-medium">${markerTitle}</p>`))
        .addTo(currentMap);
    });

    // Adjust map bounds to show all markers and locations
    if (markers.length > 0 || locations.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      
      markers.forEach(marker => {
        bounds.extend([marker.lng, marker.lat]);
      });

      locations.forEach(location => {
        bounds.extend(location.coordinates);
      });
      
      currentMap.fitBounds(bounds, {
        padding: 50
      });
    }

    return () => {
      // No need to clean up map as it will persist as long as the component is mounted
    };
  }, [center, markers, locations]);

  return (
    <Card>
      <div ref={mapContainer} className="w-full h-72 rounded-lg overflow-hidden" />
    </Card>
  );
};

export default TourMap;
