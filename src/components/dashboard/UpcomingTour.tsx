
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Reservation } from "@/hooks/use-reservations";

interface UpcomingTourProps {
  reservation: Reservation;
}

export function UpcomingTour({ reservation }: UpcomingTourProps) {
  const navigate = useNavigate();
  
  // Calcula los días restantes hasta el tour
  const today = new Date();
  const tourDate = new Date(reservation.date);
  const daysLeft = Math.ceil((tourDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="bg-gradient-to-r from-red-50 to-white border-red-100 overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center text-red-800">
            <Calendar className="mr-2 h-5 w-5" />
            Tu próximo viaje
            {daysLeft <= 7 && (
              <Badge className="ml-2 bg-red-100 text-red-800 border-red-200">
                {daysLeft === 0 ? "¡Hoy!" : daysLeft === 1 ? "¡Mañana!" : `En ${daysLeft} días`}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="h-24 w-32 relative rounded overflow-hidden">
              <img 
                src={reservation.image} 
                alt={reservation.title}
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">{reservation.title}</h3>
              <div className="flex items-center text-sm text-gray-600 mb-1">
                <Calendar className="mr-2 h-4 w-4" />
                {new Date(reservation.date).toLocaleDateString('es-ES', { 
                  weekday: 'long',
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="mr-2 h-4 w-4" />
                {reservation.location}
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="outline" className="bg-white">
                  {reservation.people} {reservation.people === 1 ? 'persona' : 'personas'}
                </Badge>
                <Badge variant="outline" className="bg-white">
                  {reservation.time}
                </Badge>
              </div>
            </div>
            <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto">
              <Button 
                variant="default"
                className="bg-red-600 hover:bg-red-700"
                onClick={() => navigate(`/tour/${reservation.tour_id}`)}
              >
                Ver detalles
              </Button>
              <Button 
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={() => {
                  // Podríamos abrir un mapa, añadir al calendario, etc.
                  window.open(`https://maps.google.com/?q=Switzerland`, "_blank");
                }}
              >
                Ver en mapa
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
