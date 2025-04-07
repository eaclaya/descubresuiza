
import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapStop, Coordinates, TourMapProps } from './types';

// Fix Leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create custom marker icon for better style
const customIcon = L.icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Helper component to fit bounds automatically
const FitBounds: React.FC<{ stops: MapStop[] }> = ({ stops }) => {
  const map = useMap();
  
  useEffect(() => {
    if (stops.length > 0) {
      const bounds = L.latLngBounds(stops.map(stop => [stop.coordinates.lat, stop.coordinates.lng] as [number, number]));
      map.fitBounds(bounds, {
        padding: [50, 50],
        maxZoom: 12,
        animate: true
      });
    }
  }, [stops, map]);
  
  return null;
};

const TourMap: React.FC<TourMapProps> = ({ center, stops }) => {
  const mapRef = useRef<L.Map | null>(null);
  const [isMapReady, setIsMapReady] = useState<boolean>(false);

  useEffect(() => {
    if (mapRef.current) {
      setIsMapReady(true);
      mapRef.current.invalidateSize();
    }
  }, [mapRef]);

  // Create polyline positions from stops
  const polylinePositions = stops.map(stop => [stop.coordinates.lat, stop.coordinates.lng] as [number, number]);

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={8}
      style={{ height: '100%', width: '100%' }}
      whenReady={() => setIsMapReady(true)}
      ref={(map) => { mapRef.current = map as L.Map | null }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {stops.map((stop, index) => (
        <Marker 
          key={`${stop.name}-${index}`}
          position={[stop.coordinates.lat, stop.coordinates.lng]}
          icon={customIcon}
        >
          <Popup>
            <div>
              <h3 className="font-bold">{stop.name}</h3>
              {index === 0 ? (
                <p className="text-xs text-gray-600">Inicio del tour</p>
              ) : index === stops.length - 1 ? (
                <p className="text-xs text-gray-600">Fin del recorrido</p>
              ) : (
                <p className="text-xs text-gray-600">Parada {index}</p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
      
      <Polyline 
        positions={polylinePositions}
        color={'#dc2626'}
        weight={3}
        opacity={0.7}
        dashArray="5,10"
      />
      
      <FitBounds stops={stops} />
    </MapContainer>
  );
};

export default TourMap;
