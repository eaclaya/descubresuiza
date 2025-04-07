
import React, { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Maximize, Minimize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface TourMapProps {
  lat?: number;
  lng?: number;
  zoom?: number;
  locations?: Array<{ lat: number; lng: number; title: string }>;
}

const TourMap: React.FC<TourMapProps> = ({ lat, lng, zoom = 8, locations = [] }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mapKey, setMapKey] = useState<string>("");
  const mapContainerRef = useRef<HTMLDivElement>(null);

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

  if (!lat || !lng) {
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
                    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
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
            src={`https://www.google.com/maps/embed/v1/place?key=${mapKey}&q=${lat},${lng}&zoom=${zoom}`}
          ></iframe>
          
          {/* Location markers would be rendered here in a real implementation */}
          {locations.length > 0 && isExpanded && (
            <div className="absolute bottom-4 left-4 bg-white/90 p-3 rounded-lg shadow-md max-w-xs max-h-48 overflow-y-auto">
              <h4 className="font-medium mb-2">Puntos de interés</h4>
              <ul className="space-y-1">
                {locations.map((location, index) => (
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
