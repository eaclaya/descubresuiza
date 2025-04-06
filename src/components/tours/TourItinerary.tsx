
import React from "react";
import { 
  CalendarCheck, 
  Clock, 
  MapPin, 
  Info, 
  Star, 
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Separator } from "@/components/ui/separator";
import { 
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export interface ItineraryStop {
  id: string;
  title: string;
  duration: string;
  description: string;
  imageUrl?: string;
  rating?: number;
  reviewCount?: number;
  includesEntry?: boolean;
}

interface TourItineraryProps {
  stops: ItineraryStop[];
}

const TourItinerary: React.FC<TourItineraryProps> = ({ stops }) => {
  const [expandedStops, setExpandedStops] = React.useState<{[key: string]: boolean}>({});

  const toggleStop = (stopId: string) => {
    setExpandedStops(prev => ({
      ...prev,
      [stopId]: !prev[stopId]
    }));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Itinerario</h2>
        <Badge variant="outline" className="flex items-center gap-1 py-1">
          <CalendarCheck className="h-3.5 w-3.5" /> 8 horas
        </Badge>
      </div>
      
      <div className="relative">
        {/* Línea vertical del itinerario */}
        <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-gray-200"></div>
        
        {stops.map((stop, index) => (
          <div key={stop.id} className="relative mb-8 last:mb-0">
            <div className="flex">
              {/* Círculo numerado */}
              <div className="z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-white font-medium text-sm">
                {index + 1}
              </div>
              
              {/* Contenido de la parada */}
              <Card className="ml-4 flex-1 border-gray-200">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    {stop.imageUrl && (
                      <div className="w-full md:w-1/3 overflow-hidden rounded-md">
                        <AspectRatio ratio={4/3}>
                          <img 
                            src={stop.imageUrl} 
                            alt={stop.title}
                            className="h-full w-full object-cover"
                          />
                        </AspectRatio>
                      </div>
                    )}
                    
                    <div className="w-full md:w-2/3">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg">{stop.title}</h3>
                            {stop.includesEntry && (
                              <Badge variant="secondary" className="text-xs">Entrada incluida</Badge>
                            )}
                          </div>
                          
                          {stop.rating && (
                            <div className="flex items-center mt-1 text-sm">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    fill={i < Math.floor(stop.rating || 0) ? "#FFB800" : "none"} 
                                    className={`h-3.5 w-3.5 ${i < Math.floor(stop.rating || 0) ? "text-amber-400" : "text-gray-300"}`} 
                                  />
                                ))}
                              </div>
                              <span className="ml-1 text-gray-600">{stop.rating}</span>
                              {stop.reviewCount && (
                                <span className="text-gray-500 ml-1">
                                  ({stop.reviewCount})
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center">
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {stop.duration}
                          </Badge>
                        </div>
                      </div>
                      
                      <Collapsible
                        open={expandedStops[stop.id]}
                        onOpenChange={() => toggleStop(stop.id)}
                        className="mt-3"
                      >
                        <CollapsibleContent className="text-gray-700 text-sm mt-2">
                          <p>{stop.description}</p>
                        </CollapsibleContent>
                        
                        <CollapsibleTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="w-full mt-2 text-red-600 hover:text-red-700 hover:bg-red-50 p-1 h-auto flex items-center justify-center"
                          >
                            {expandedStops[stop.id] ? (
                              <>
                                <ChevronUp className="h-4 w-4 mr-1" />
                                <span>Ver menos</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown className="h-4 w-4 mr-1" />
                                <span>Más información sobre {stop.title}</span>
                              </>
                            )}
                          </Button>
                        </CollapsibleTrigger>
                      </Collapsible>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
        
        <div className="relative pt-4">
          <div className="flex">
            <div className="z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-white font-medium text-sm">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="ml-4 flex-1">
              <p className="font-medium">Volverás al punto de partida</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold mb-3">Lo que está incluido:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <span>Conexión Wi-Fi a bordo</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <span>Vehículo con aire acondicionado</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <span>Guía conductor y atención personalizada</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <span>Recogida en el hotel</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <span>Entrada a la Fábrica de Chocolate Lindt</span>
          </div>
        </div>
        
        <Separator className="my-4" />
        
        <h3 className="text-lg font-semibold mb-3">Lo que no está incluido:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-gray-400" />
            <span>Almuerzo</span>
          </div>
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-gray-400" />
            <span>Propina</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourItinerary;
