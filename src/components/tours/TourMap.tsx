
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Info, Compass, Mountain, Map as MapIcon, Navigation, Layers } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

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
  title?: string;
  is3D?: boolean;
}

const TourMap: React.FC<TourMapProps> = ({ 
  locations = [], 
  center,
  zoom = 9,
  lat,
  lng,
  title = "Mapa del Itinerario",
  is3D = true
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>("");
  const [tokenSubmitted, setTokenSubmitted] = useState<boolean>(false);
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);
  const [mapView, setMapView] = useState<"3d" | "satellite" | "streets">("3d");
  
  // Determine final center coordinates from props
  const finalCenter = center || (lat && lng ? { lat, lng } : { lng: 8.5417, lat: 47.3769 });
  
  // Inicializa el mapa cuando se proporciona el token
  useEffect(() => {
    if (!mapboxToken || !tokenSubmitted || !mapContainer.current) return;
    
    mapboxgl.accessToken = mapboxToken;
    
    try {
      // Seleccionar el estilo de mapa según la vista elegida
      let mapStyle = 'mapbox://styles/mapbox/streets-v11';
      let pitch = 0;
      let bearing = 0;
      
      if (mapView === "satellite") {
        mapStyle = 'mapbox://styles/mapbox/satellite-streets-v11';
      } else if (mapView === "3d") {
        mapStyle = 'mapbox://styles/mapbox/light-v11';
        pitch = 60; // Inclinación para efecto 3D
        bearing = 20; // Ángulo de rotación
      }
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: mapStyle,
        center: [finalCenter.lng, finalCenter.lat],
        zoom: zoom,
        pitch: pitch,
        bearing: bearing,
        antialias: true // Mejora la renderización 3D
      });
  
      // Agregar controles de navegación
      map.current.addControl(
        new mapboxgl.NavigationControl(),
        'top-right'
      );
      
      // Habilitar rotación 3D en modo 3D
      if (mapView === "3d") {
        map.current.dragRotate.enable();
        map.current.touchZoomRotate.enableRotation();
      }
  
      // Cuando el mapa se ha cargado, agregamos marcadores y rutas
      map.current.on('load', () => {
        setMapLoaded(true);
        
        // Añadir efecto 3D si corresponde
        if (mapView === "3d") {
          // Agregar edificios 3D
          map.current?.addLayer({
            'id': '3d-buildings',
            'source': 'composite',
            'source-layer': 'building',
            'filter': ['==', 'extrude', 'true'],
            'type': 'fill-extrusion',
            'minzoom': 15,
            'paint': {
              'fill-extrusion-color': '#aaa',
              'fill-extrusion-height': [
                'interpolate', ['linear'], ['zoom'],
                15, 0,
                16, ['get', 'height']
              ],
              'fill-extrusion-base': [
                'interpolate', ['linear'], ['zoom'],
                15, 0,
                16, ['get', 'min_height']
              ],
              'fill-extrusion-opacity': 0.6
            }
          });
          
          // Añadir terreno
          map.current?.addSource('mapbox-dem', {
            'type': 'raster-dem',
            'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
            'tileSize': 512,
            'maxzoom': 14
          });
          
          map.current?.setTerrain({ 'source': 'mapbox-dem', 'exaggeration': 1.5 });
        }
        
        // If no locations provided but we have lat/lng, add a single marker
        if (locations.length === 0 && (lat || center)) {
          const el = document.createElement('div');
          el.className = 'marker';
          el.innerHTML = `<div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm shadow-lg">1</div>`;
          
          new mapboxgl.Marker(el)
            .setLngLat([finalCenter.lng, finalCenter.lat])
            .addTo(map.current!);
            
          // Agregar efecto de pulso en el marcador principal
          const pulseElement = document.createElement('div');
          pulseElement.className = 'pulse-marker';
          pulseElement.innerHTML = `<div class="absolute w-16 h-16 rounded-full bg-red-400 opacity-30 animate-ping"></div>`;
          
          new mapboxgl.Marker(pulseElement, { offset: [0, 0] })
            .setLngLat([finalCenter.lng, finalCenter.lat])
            .addTo(map.current!);
        } else {
          // Agregar marcadores para cada ubicación
          locations.forEach((location, index) => {
            // Crear elemento personalizado como marcador
            const el = document.createElement('div');
            el.className = 'marker';
            el.innerHTML = `<div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm shadow-lg">${index + 1}</div>`;
            
            // Crear y agregar el marcador al mapa
            new mapboxgl.Marker(el)
              .setLngLat([location.coordinates.lng, location.coordinates.lat])
              .setPopup(new mapboxgl.Popup({ offset: 25, closeButton: false, className: 'custom-popup' })
                .setHTML(`
                  <div class="p-2">
                    <h3 class="font-bold text-lg">${location.name}</h3>
                    <p class="text-sm text-gray-700">${location.description}</p>
                  </div>
                `))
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
            
            // Línea de ruta con efecto de desplazamiento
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
            
            // Agregar una línea animada que se desplaza a lo largo de la ruta
            map.current!.addLayer({
              'id': 'route-animated',
              'type': 'line',
              'source': 'route',
              'layout': {
                'line-join': 'round',
                'line-cap': 'round'
              },
              'paint': {
                'line-color': '#ffffff',
                'line-width': 2,
                'line-dasharray': [0, 4, 3],
                'line-opacity': 0.9
              }
            });
            
            // Animar la línea
            let step = 0;
            const animateDashArray = () => {
              const dashArraySeq = [
                [0, 4, 3],
                [1, 4, 2],
                [2, 4, 1],
                [3, 4, 0],
                [0, 1, 3, 3],
                [0, 2, 3, 2],
                [0, 3, 3, 1]
              ];
              
              step = (step + 1) % dashArraySeq.length;
              map.current?.setPaintProperty('route-animated', 'line-dasharray', dashArraySeq[step]);
              requestAnimationFrame(() => {
                setTimeout(animateDashArray, 50);
              });
            };
            
            if (map.current) {
              requestAnimationFrame(animateDashArray);
            }
            
            // Ajustar el mapa para mostrar todas las ubicaciones
            const bounds = new mapboxgl.LngLatBounds();
            routeCoordinates.forEach(coord => bounds.extend(coord as [number, number]));
            
            map.current!.fitBounds(bounds, {
              padding: { top: 80, bottom: 80, left: 80, right: 80 },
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
  }, [mapboxToken, tokenSubmitted, locations, finalCenter, zoom, lat, lng, mapView]);
  
  const handleTokenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mapboxToken) {
      setTokenSubmitted(true);
    }
  };
  
  const handleViewChange = (view: "3d" | "satellite" | "streets") => {
    setMapView(view);
    setTokenSubmitted(false); // Reinicia el mapa al cambiar la vista
    if (mapboxToken) {
      setTimeout(() => {
        setTokenSubmitted(true);
      }, 100);
    }
  };
  
  // Estilos CSS para los marcadores
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .marker {
        cursor: pointer;
        transition: transform 0.2s;
      }
      .marker:hover {
        transform: scale(1.1);
      }
      .mapboxgl-popup {
        max-width: 280px;
        font-family: 'Inter', sans-serif;
      }
      .mapboxgl-popup-content {
        padding: 12px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        border: 1px solid rgba(0,0,0,0.05);
      }
      .custom-popup .mapboxgl-popup-content {
        background-color: rgba(255,255,255,0.95);
        backdrop-filter: blur(8px);
      }
      .custom-popup .mapboxgl-popup-tip {
        border-top-color: rgba(255,255,255,0.95);
      }
      .pulse-marker {
        pointer-events: none;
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
      <Card className="p-5 border border-gray-200 shadow-sm bg-white/80 backdrop-blur-sm">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <div className="flex items-center text-amber-600 bg-amber-50 p-3 rounded mb-4">
          <Info className="h-5 w-5 mr-2 flex-shrink-0" />
          <p className="text-sm">
            Para visualizar el mapa interactivo necesitas una clave de API pública de Mapbox. Puedes obtener una 
            gratuitamente en <a href="https://mapbox.com/" target="_blank" rel="noreferrer" className="underline font-medium">mapbox.com</a>.
          </p>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Selecciona el tipo de vista del mapa:</p>
          <Tabs 
            value={mapView} 
            onValueChange={(value) => handleViewChange(value as "3d" | "satellite" | "streets")}
            className="w-full"
          >
            <TabsList className="w-full mb-2">
              <TabsTrigger value="3d" className="flex-1">
                <Mountain className="h-4 w-4 mr-1.5" /> 3D
              </TabsTrigger>
              <TabsTrigger value="satellite" className="flex-1">
                <Layers className="h-4 w-4 mr-1.5" /> Satélite
              </TabsTrigger>
              <TabsTrigger value="streets" className="flex-1">
                <MapIcon className="h-4 w-4 mr-1.5" /> Calles
              </TabsTrigger>
            </TabsList>
            <TabsContent value="3d" className="text-xs text-gray-500 italic mt-0">
              Vista 3D con edificios y terreno en relieve para una experiencia inmersiva.
            </TabsContent>
            <TabsContent value="satellite" className="text-xs text-gray-500 italic mt-0">
              Imágenes de satélite detalladas con nombres de calles.
            </TabsContent>
            <TabsContent value="streets" className="text-xs text-gray-500 italic mt-0">
              Mapa tradicional con calles detalladas.
            </TabsContent>
          </Tabs>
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
              className="border-gray-300"
            />
            <p className="text-xs text-gray-500 mt-1">
              Tu token solo se almacena localmente en tu navegador y no se envía a nuestros servidores.
            </p>
          </div>
          <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 shadow-sm">
            <Navigation className="h-4 w-4 mr-1.5" />
            Cargar Mapa
          </Button>
        </form>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">{title}</h3>
      <div className="flex flex-wrap gap-2 mb-2">
        <Button 
          size="sm" 
          variant={mapView === "3d" ? "default" : "outline"} 
          className={mapView === "3d" ? "bg-red-600 hover:bg-red-700" : ""}
          onClick={() => handleViewChange("3d")}
        >
          <Mountain className="h-4 w-4 mr-1.5" /> Vista 3D
        </Button>
        <Button 
          size="sm" 
          variant={mapView === "satellite" ? "default" : "outline"} 
          className={mapView === "satellite" ? "bg-red-600 hover:bg-red-700" : ""}
          onClick={() => handleViewChange("satellite")}
        >
          <Layers className="h-4 w-4 mr-1.5" /> Satélite
        </Button>
        <Button 
          size="sm" 
          variant={mapView === "streets" ? "default" : "outline"} 
          className={mapView === "streets" ? "bg-red-600 hover:bg-red-700" : ""}
          onClick={() => handleViewChange("streets")}
        >
          <MapIcon className="h-4 w-4 mr-1.5" /> Calles
        </Button>
      </div>
      
      <div 
        ref={mapContainer} 
        className="h-[450px] w-full rounded-lg shadow-md transition-all duration-300 transform hover:shadow-lg" 
        style={{ 
          border: "1px solid #e2e8f0",
          position: "relative"
        }}
      >
        {!mapLoaded && (
          <div className="h-full flex items-center justify-center bg-gray-100 rounded-lg">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600 mb-2"></div>
              <span className="text-gray-500">Cargando mapa...</span>
            </div>
          </div>
        )}
        <div className="absolute bottom-4 right-4 z-10 bg-white/80 backdrop-blur-sm p-2 rounded-md text-xs text-gray-500 shadow">
          <Compass className="h-3 w-3 inline mr-1" /> 
          <span>Haz click y arrastra para navegar en 3D</span>
        </div>
      </div>
    </div>
  );
};

export default TourMap;
