
import React, { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Maximize, Minimize, Map as MapIcon, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

interface TourMapProps {
  lat?: number;
  lng?: number;
  zoom?: number;
  locations?: Array<{ lat: number; lng: number; title: string; description?: string }>;
}

const TourMap: React.FC<TourMapProps> = ({ lat, lng, zoom = 8, locations = [] }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mapKey, setMapKey] = useState<string>("");
  const [activeLocationIndex, setActiveLocationIndex] = useState<number | null>(null);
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

  const handleLocationSelect = (index: number) => {
    setActiveLocationIndex(index === activeLocationIndex ? null : index);
  };

  if (!lat || !lng) {
    return (
      <Card className="h-64 w-full bg-gray-100 overflow-hidden">
        <CardContent className="h-full flex flex-col items-center justify-center p-6">
          <MapIcon className="h-12 w-12 text-gray-400 mb-3" />
          <h3 className="text-lg font-medium text-gray-500 mb-1">Mapa no disponible</h3>
          <p className="text-sm text-gray-400 text-center">
            No hay coordenadas disponibles para este tour
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      <AnimatePresence>
        <motion.div 
          className={`relative rounded-lg overflow-hidden transition-all duration-500 ${
            isExpanded ? "fixed inset-0 z-50 bg-white p-4 m-4 rounded-lg shadow-2xl" : "h-64 w-full"
          }`}
          initial={false}
          animate={{ 
            height: isExpanded ? "calc(100vh - 2rem)" : "16rem",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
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

            {isExpanded && locations.length > 0 && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="secondary"
                      size="icon"
                      className="bg-white/80 hover:bg-white shadow-md"
                    >
                      <Layers className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Cambiar vista de mapa</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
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
            
            {/* Location markers information */}
            {locations.length > 0 && (
              <div className={`absolute ${isExpanded ? 'bottom-4 left-4' : 'bottom-2 left-2'} max-w-xs`}>
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/90 p-3 rounded-lg shadow-md"
                >
                  <h4 className="font-medium text-sm mb-2 flex items-center">
                    <MapPin className="w-4 h-4 text-red-500 mr-1" /> 
                    {isExpanded ? 'Puntos de interés' : `${locations.length} puntos`}
                  </h4>
                  
                  {isExpanded && (
                    <ul className="space-y-1 max-h-48 overflow-y-auto pr-1 text-sm">
                      {locations.map((location, index) => (
                        <li 
                          key={index} 
                          className={`flex items-center p-1 rounded cursor-pointer transition-colors ${
                            activeLocationIndex === index ? 'bg-red-50 text-red-700' : 'hover:bg-gray-100'
                          }`}
                          onClick={() => handleLocationSelect(index)}
                        >
                          <div className="w-4 h-4 mr-2 flex items-center justify-center">
                            <div className={`w-2 h-2 rounded-full ${
                              activeLocationIndex === index ? 'bg-red-500' : 'bg-gray-400'
                            }`}></div>
                          </div>
                          {location.title}
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeLocationIndex !== null && isExpanded && locations[activeLocationIndex]?.description && (
                    <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-100 text-sm">
                      <p>{locations[activeLocationIndex].description}</p>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </div>
          
          {isExpanded && (
            <Button 
              className="absolute bottom-4 right-4 bg-red-600 hover:bg-red-700 text-white shadow-md"
              onClick={toggleMapSize}
            >
              Cerrar mapa
            </Button>
          )}
        </motion.div>
      </AnimatePresence>
      
      <p className="text-xs text-gray-500 text-center">
        Haz clic en el mapa para ampliar y explorar la ubicación
      </p>
    </div>
  );
};

export default TourMap;
