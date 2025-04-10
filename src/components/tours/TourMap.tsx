
import React, { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Maximize, Minimize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface Location {
  lat?: number;
  lng?: number;
  coordinates?: [number, number]; // Format [longitude, latitude]
  title?: string;
  name?: string;
}

interface TourMapProps {
  lat?: number;
  lng?: number;
  zoom?: number;
  locations?: Location[];
}

const TourMap: React.FC<TourMapProps> = ({ lat, lng, zoom = 8, locations = [] }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mapKey, setMapKey] = useState<string>("");
  const mapContainerRef = useRef<HTMLDivElement>(null);
  
  // Process locations to normalize coordinate format
  const processedLocations = locations.map(location => {
    // If we have coordinates in the format [longitude, latitude]
    if (location.coordinates) {
      return {
        lng: location.coordinates[0],
        lat: location.coordinates[1],
        title: location.title || location.name || "Ubicación" 
      };
    }
    
    // If we have lat/lng directly
    if (location.lat !== undefined && location.lng !== undefined) {
      return {
        lat: location.lat,
        lng: location.lng,
        title: location.title || location.name || "Ubicación"
      };
    }
    
    // Default location if none provided
    return {
      lat: lat || 46.8182,
      lng: lng || 8.2275,
      title: location.title || location.name || "Ubicación"
    };
  });

  // Function to load Google Maps API dynamically
  useEffect(() => {
    // Use a sample API key that would be replaced in production
    const mapApiKey = "AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8";
    setMapKey(mapApiKey);
  }, []);

  // Function to toggle map size
  const toggleMapSize = () => {
    setIsExpanded(!isExpanded);
    // Give time for the animation to complete before map resize
    setTimeout(() => {
      if (window.google && mapContainerRef.current) {
        window.google.maps.event.trigger(mapContainerRef.current, 'resize');
      }
    }, 300);
  };

  // Use first location if lat/lng not provided
  const mapLat = lat || (processedLocations.length > 0 ? processedLocations[0].lat : 46.8182); // Default to center of Switzerland
  const mapLng = lng || (processedLocations.length > 0 ? processedLocations[0].lng : 8.2275);

  if (!mapLat || !mapLng) {
    return (
      <div className="h-64 w-full bg-gray-200 rounded-lg flex items-center justify-center">
        <div className="text-center space-y-2">
          <MapPin className="h-10 w-10 text-gray-400 mx-auto" />
          <p className="text-gray-500">Mapa no disponible</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div 
        className={`relative overflow-hidden transition-all duration-500 ${
          isExpanded ? "h-[70vh] fixed inset-0 z-50 bg-white p-4 m-4 rounded-lg" : "h-64 w-full"
        }`}
      >
        <div className="absolute top-2 right-2 z-10 space-x-2 flex">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="secondary" 
                  size="icon" 
                  className="bg-white/80 hover:bg-white shadow-md"
                  onClick={toggleMapSize}
                >
                  {isExpanded ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{isExpanded ? "Reducir mapa" : "Ampliar mapa"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="secondary"
                  size="icon"
                  className="bg-white/80 hover:bg-white shadow-md"
                  onClick={() => {
                    window.open(`https://www.google.com/maps/dir/?api=1&destination=${mapLat},${mapLng}`, '_blank');
                  }}
                >
                  <Navigation className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Cómo llegar</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <div 
          ref={mapContainerRef}
          className="h-full w-full bg-gray-100 rounded-lg relative overflow-hidden"
        >
          <iframe
            title="Tour location map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            src={`https://www.google.com/maps/embed/v1/place?key=${mapKey}&q=${mapLat},${mapLng}&zoom=${zoom}`}
          ></iframe>
          
          {/* Location markers would be rendered here in a real implementation */}
          {processedLocations.length > 0 && isExpanded && (
            <div className="absolute bottom-4 left-4 bg-white/90 p-3 rounded-lg shadow-md max-w-xs max-h-48 overflow-y-auto">
              <h4 className="font-medium mb-2">Puntos de interés</h4>
              <ul className="space-y-1">
                {processedLocations.map((location, index) => (
                  <li key={index} className="flex items-center text-sm">
                    <MapPin className="h-3 w-3 mr-1 text-red-500" />
                    {location.title}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        {isExpanded && (
          <Button 
            className="absolute bottom-4 right-4 bg-white/90 hover:bg-white shadow-md"
            onClick={toggleMapSize}
          >
            Cerrar
          </Button>
        )}
      </div>
      
      <p className="text-xs text-gray-500 text-center">
        Haz clic en el mapa para ver la ubicación en Google Maps
      </p>
    </div>
  );
};

export default TourMap;
