
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Info } from 'lucide-react';

// Declaramos la interfaz para las coordenadas
interface Coordinates {
  lng: number;
  lat: number;
}

interface Location {
  id: string;
  name: string;
  description: string;
  coordinates: Coordinates;
}

interface TourMapProps {
  locations?: Location[];
  center?: Coordinates;
  zoom?: number;
  lat?: number; // Add direct lat prop
  lng?: number; // Add direct lng prop
}

const TourMap: React.FC<TourMapProps> = ({ 
  locations = [], 
  center,
  zoom = 9,
  lat,
  lng
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>("");
  const [tokenSubmitted, setTokenSubmitted] = useState<boolean>(false);
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);
  
  // Determine final center coordinates from props
  const finalCenter = center || (lat && lng ? { lat, lng } : { lng: 8.5417, lat: 47.3769 });
  
  // Inicializa el mapa cuando se proporciona el token
  useEffect(() => {
    if (!mapboxToken || !tokenSubmitted || !mapContainer.current) return;
    
    mapboxgl.accessToken = mapboxToken;
    
    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [finalCenter.lng, finalCenter.lat],
        zoom: zoom
      });
  
      // Agregar controles de navegación
      map.current.addControl(
        new mapboxgl.NavigationControl(),
        'top-right'
      );
  
      // Cuando el mapa se ha cargado, agregamos marcadores y rutas
      map.current.on('load', () => {
        setMapLoaded(true);
        
        // If no locations provided but we have lat/lng, add a single marker
        if (locations.length === 0 && (lat || center)) {
          const el = document.createElement('div');
          el.className = 'marker';
          el.innerHTML = `<div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm">1</div>`;
          
          new mapboxgl.Marker(el)
            .setLngLat([finalCenter.lng, finalCenter.lat])
            .addTo(map.current!);
        } else {
          // Agregar marcadores para cada ubicación
          locations.forEach((location, index) => {
            // Crear elemento personalizado como marcador
            const el = document.createElement('div');
            el.className = 'marker';
            el.innerHTML = `<div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm">${index + 1}</div>`;
            
            // Crear y agregar el marcador al mapa
            new mapboxgl.Marker(el)
              .setLngLat([location.coordinates.lng, location.coordinates.lat])
              .setPopup(new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<h3 class="font-bold">${location.name}</h3><p>${location.description}</p>`))
              .addTo(map.current!);
          });
          
          // Si hay más de una ubicación, crear una ruta entre ellas
          if (locations.length > 1) {
            // Crear una línea para conectar los puntos
            const routeCoordinates = locations.map(location => 
              [location.coordinates.lng, location.coordinates.lat]
            );
            
            map.current!.addSource('route', {
              'type': 'geojson',
              'data': {
                'type': 'Feature',
                'properties': {},
                'geometry': {
                  'type': 'LineString',
                  'coordinates': routeCoordinates
                }
              }
            });
            
            map.current!.addLayer({
              'id': 'route',
              'type': 'line',
              'source': 'route',
              'layout': {
                'line-join': 'round',
                'line-cap': 'round'
              },
              'paint': {
                'line-color': '#e53e3e',
                'line-width': 4,
                'line-dasharray': [2, 1]
              }
            });
            
            // Ajustar el mapa para mostrar todas las ubicaciones
            const bounds = new mapboxgl.LngLatBounds();
            routeCoordinates.forEach(coord => bounds.extend(coord as [number, number]));
            
            map.current!.fitBounds(bounds, {
              padding: { top: 50, bottom: 50, left: 50, right: 50 },
              maxZoom: 15
            });
          }
        }
      });
    } catch (error) {
      console.error('Error inicializando el mapa:', error);
    }
    
    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, [mapboxToken, tokenSubmitted, locations, finalCenter, zoom, lat, lng]);
  
  const handleTokenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mapboxToken) {
      setTokenSubmitted(true);
    }
  };
  
  // Estilos CSS para los marcadores
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .marker {
        cursor: pointer;
      }
      .mapboxgl-popup {
        max-width: 200px;
      }
      .mapboxgl-popup-content {
        padding: 10px;
        border-radius: 6px;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);
  
  // Si no hay token, mostrar formulario para ingresarlo
  if (!tokenSubmitted) {
    return (
      <Card className="p-5">
        <h3 className="text-lg font-semibold mb-4">Mapa del Itinerario</h3>
        <div className="flex items-center text-amber-600 bg-amber-50 p-3 rounded mb-4">
          <Info className="h-5 w-5 mr-2 flex-shrink-0" />
          <p className="text-sm">
            Para visualizar el mapa necesitas una clave de API pública de Mapbox. Puedes obtener una 
            gratuitamente en <a href="https://mapbox.com/" target="_blank" rel="noreferrer" className="underline">mapbox.com</a>.
          </p>
        </div>
        <form onSubmit={handleTokenSubmit} className="space-y-4">
          <div>
            <label htmlFor="mapbox-token" className="block text-sm font-medium mb-1">
              Mapbox API Token
            </label>
            <Input 
              id="mapbox-token"
              type="text" 
              placeholder="Ingresa tu token público de Mapbox" 
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Tu token solo se almacena localmente en tu navegador y no se envía a nuestros servidores.
            </p>
          </div>
          <Button type="submit" className="w-full">Cargar Mapa</Button>
        </form>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">Mapa del Itinerario</h3>
      <div 
        ref={mapContainer} 
        className="h-[400px] w-full rounded-lg shadow-md" 
        style={{ border: "1px solid #e2e8f0" }}
      >
        {!mapLoaded && (
          <div className="h-full flex items-center justify-center bg-gray-100">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TourMap;
