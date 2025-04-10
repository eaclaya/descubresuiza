
import React, { useEffect, useRef } from 'react';

interface TourMapProps {
  lat: number;
  lng: number;
  zoom: number;
  locations?: Array<{
    name: string;
    lat: number;
    lng: number;
  }>;
}

const TourMap: React.FC<TourMapProps> = ({ lat, lng, zoom, locations = [] }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Aquí se implementaría la funcionalidad real del mapa
    // Por ahora, solo mostramos un placeholder
    if (mapContainerRef.current) {
      const mapContainer = mapContainerRef.current;
      
      mapContainer.innerHTML = '';
      
      // Crear contenido de placeholder
      const placeholderContent = document.createElement('div');
      placeholderContent.className = 'flex flex-col items-center justify-center w-full h-full';
      
      const mapIcon = document.createElement('div');
      mapIcon.className = 'text-4xl mb-2 text-gray-400';
      mapIcon.textContent = '📍';
      
      const latLngText = document.createElement('p');
      latLngText.className = 'text-sm text-gray-500';
      latLngText.textContent = `Coordenadas: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
      
      const zoomText = document.createElement('p');
      zoomText.className = 'text-xs text-gray-400 mt-1';
      zoomText.textContent = `Zoom: ${zoom}`;
      
      placeholderContent.appendChild(mapIcon);
      placeholderContent.appendChild(latLngText);
      placeholderContent.appendChild(zoomText);
      
      mapContainer.appendChild(placeholderContent);
    }
  }, [lat, lng, zoom, locations]);
  
  return (
    <div 
      ref={mapContainerRef}
      className="w-full h-64 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center shadow-sm"
      aria-label="Mapa de ubicación"
    >
      <div className="text-gray-400 text-center">
        <div className="text-2xl mb-1">📍</div>
        <p>Mapa de ubicación</p>
      </div>
    </div>
  );
};

export default TourMap;
