
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SITE_DOMAIN } from "@/utils/constants";

// Actualizamos la interfaz para que sea compatible con las reservas adaptadas
export interface HistoryReservation {
  id: string;
  tourId?: string;
  tourName?: string;
  title?: string;
  date: string;
  time: string;
  people: number;
  status: string;
  price: number;
  imageUrl?: string;
  image?: string;
  location: string;
  tour_id?: string;
  meetingPoint?: string;
}

interface HistoryListProps {
  completedReservations: HistoryReservation[];
  loading: boolean;
}

export const HistoryList: React.FC<HistoryListProps> = ({ completedReservations, loading }) => {
  const navigate = useNavigate();
  
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <Card key={i} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex gap-4">
                <Skeleton className="h-16 w-16 rounded" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }
  
  if (completedReservations.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-4">
        No tienes tours completados.
      </p>
    );
  }
  
  return (
    <div className="space-y-3">
      {completedReservations.map((reservation) => {
        const tourId = reservation.tourId || reservation.tour_id;
        const tourName = reservation.tourName || reservation.title;
        const imageUrl = reservation.imageUrl || reservation.image;
        
        const dateObj = new Date(reservation.date);
        const formattedDate = new Intl.DateTimeFormat('es-ES', { 
          day: 'numeric', 
          month: 'long', 
          year: 'numeric' 
        }).format(dateObj);
        
        return (
          <Card key={reservation.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex gap-4">
                {imageUrl && (
                  <div className="flex-shrink-0">
                    <img 
                      src={imageUrl.startsWith('http') ? imageUrl : `${SITE_DOMAIN}${imageUrl}`}
                      alt={tourName || "Tour"}
                      className="h-16 w-16 object-cover rounded"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/placeholder.svg";
                      }}
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium truncate">{tourName}</h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{formattedDate}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      <span>{reservation.time}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      <span>{reservation.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      <span>{reservation.people}</span>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-right flex-shrink-0">
                  <div className="font-medium">
                    {reservation.price.toLocaleString('es-ES', { style: 'currency', currency: 'CHF' })}
                  </div>
                  <div className="text-muted-foreground mt-1">
                    Completado
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default HistoryList;
