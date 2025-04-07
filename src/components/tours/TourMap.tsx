import React from "react";

interface TourMapProps {
  lat?: number;
  lng?: number;
  zoom?: number;
  locations?: Array<{ lat: number; lng: number; title: string }>;
}

const TourMap: React.FC<TourMapProps> = ({ lat, lng, zoom = 8, locations = [] }) => {
  // Esta es una versión simplificada del mapa sin integración real con Google Maps o Mapbox
  // En una implementación real, usaríamos alguna biblioteca de mapas como Google Maps, Mapbox o Leaflet

  if (!lat || !lng) {
    return (
      <div className="h-64 w-full bg-gray-200 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">Mapa no disponible</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="h-64 w-full bg-gray-100 rounded-lg relative overflow-hidden">
        <iframe
          title="Tour location map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${lat},${lng}&zoom=${zoom}`}
        ></iframe>
        
        {/* En un componente real, procesaríamos `locations` para mostrar múltiples marcadores */}
      </div>
      <p className="text-xs text-gray-500 text-center">
        Haz clic en el mapa para ver la ubicación en Google Maps
      </p>
    </div>
  );
};

export default TourMap;
