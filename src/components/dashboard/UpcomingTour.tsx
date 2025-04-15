
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Users, Calendar, ImageIcon } from "lucide-react";
import { Reservation } from "@/hooks/use-reservations";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

interface UpcomingTourProps {
  tour: Reservation;
  className?: string;
}

export function UpcomingTour({ tour, className }: UpcomingTourProps) {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  
  const formattedDate = new Date(tour.date).toLocaleDateString('es-ES', { 
    weekday: 'long',
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });
  
  // Capitalize first letter
  const capitalizedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
  
  // Calculate days remaining
  const today = new Date();
  const tourDate = new Date(tour.date);
  const daysRemaining = Math.ceil((tourDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  return (
    <Card className={`overflow-hidden ${className || ''}`}>
      <div className="relative h-40">
        {!imageError ? (
          <img 
            src={tour.image} 
            alt={tour.title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <ImageIcon className="h-12 w-12 text-gray-400" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col justify-end px-5 py-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-white text-lg font-bold mb-1">{tour.title}</h3>
            <div className="flex items-center">
              <Badge variant="outline" className="bg-white/20 text-white border-none">
                {capitalizedDate}
              </Badge>
              {daysRemaining > 0 && (
                <Badge className="bg-red-500 ml-2">
                  {daysRemaining === 1 ? '¡Mañana!' : `En ${daysRemaining} días`}
                </Badge>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      
      <CardHeader className="pb-0">
        <CardTitle className="text-lg flex items-center">
          <Calendar className="mr-2 h-5 w-5 text-red-600" />
          Tu próximo viaje
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-3 my-3"
        >
          <div className="flex items-center text-sm text-gray-700">
            <Clock className="mr-2 h-4 w-4 text-red-500" />
            <span>{tour.time}</span>
          </div>
          <div className="flex items-center text-sm text-gray-700">
            <MapPin className="mr-2 h-4 w-4 text-red-500" />
            <span>{tour.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-700">
            <Users className="mr-2 h-4 w-4 text-red-500" />
            <span>{tour.people} {tour.people === 1 ? 'persona' : 'personas'}</span>
          </div>
          <div className="flex items-center text-sm text-gray-700 font-semibold">
            <span>CHF {tour.price.toFixed(2)}</span>
          </div>
        </motion.div>
        
        <div className="flex space-x-2 mt-2">
          <Button 
            className="flex-1" 
            onClick={() => navigate(`/tours/${tour.tour_id}`)}
            variant="outline"
            size="sm"
          >
            Ver detalles
          </Button>
          <Button 
            className="flex-1" 
            onClick={() => navigate("/notificaciones")}
            size="sm"
          >
            Información del viaje
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
