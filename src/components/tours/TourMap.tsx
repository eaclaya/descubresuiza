
import { TourMapProps } from "./types";
import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// Replace with your actual Mapbox token
mapboxgl.accessToken = 'pk.eyJ1IjoibG92YWJsZWRldiIsImEiOiJjbHI5cDRlaWIydzltMmpvNGhzZmx6OXZvIn0.a-KUZ1Iu6jZ0dXIiZbsJFQ';

const TourMap = ({ center, zoom, className = "" }: TourMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current) return; // Initialize map only once

    if (mapContainer.current) {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [center.lng, center.lat],
        zoom: zoom
      });

      // Add marker
      new mapboxgl.Marker({ color: '#FF0000' })
        .setLngLat([center.lng, center.lat])
        .addTo(map.current);

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
    }

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, [center, zoom]);

  return <div ref={mapContainer} className={className} />;
};

export default TourMap;
