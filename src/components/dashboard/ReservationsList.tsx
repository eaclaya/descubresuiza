
import React from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Calendar, MapPin, Users } from "lucide-react";

interface DashboardReservation {
  id: string;
  title: string;
  date: string;
  status: "confirmada" | "pendiente" | "cancelada" | "completada";
  location: string;
  time: string;
  people: number;
  price: number;
  image: string;
  tourId: string;
  currency?: string;
}

interface ReservationsListProps {
  reservations: DashboardReservation[];
  loading: boolean;
  onCancelReservation?: (id: string) => void;
}

export function ReservationsList({ reservations, loading, onCancelReservation }: ReservationsListProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="border rounded-lg p-4 bg-white">
            <div className="flex items-start gap-4">
              <Skeleton className="h-16 w-16 rounded" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex gap-4">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
              <Skeleton className="h-8 w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (reservations.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">No tienes reservas activas.</p>
        <Button 
          onClick={() => window.location.href = "/tours"}
          className="bg-red-600 hover:bg-red-700"
        >
          Explorar Tours
        </Button>
      </div>
    );
  }

  const handleCancelReservation = async (id: string) => {
    if (!onCancelReservation) return;
    
    try {
      await onCancelReservation(id);
    } catch (error) {
      console.error('Error canceling reservation:', error);
    }
  };

  return (
    <div className="space-y-4">
      {reservations.map((reservation) => (
        <div key={reservation.id} className="border rounded-lg p-4 bg-white">
          <div className="flex items-start gap-4">
            <div className="h-16 w-16 bg-gray-200 rounded overflow-hidden">
              <img 
                src={reservation.image} 
                alt={reservation.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{reservation.title}</h3>
              
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  <span>{new Date(reservation.date).toLocaleDateString('es-ES')}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-1 h-4 w-4" />
                  <span>{reservation.time}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="mr-1 h-4 w-4" />
                  <span>{reservation.location}</span>
                </div>
                <div className="flex items-center">
                  <Users className="mr-1 h-4 w-4" />
                  <span>{reservation.people} personas</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-3">
                <div>
                  <span className="font-semibold text-lg">
                    {(reservation.currency || 'CHF')} {Number(reservation.price || 0).toFixed(2)}
                  </span>
                  <span className={`ml-3 px-2 py-1 rounded-full text-xs font-medium ${
                    reservation.status === 'confirmada' ? 'bg-green-100 text-green-800' :
                    reservation.status === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                    reservation.status === 'cancelada' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                  </span>
                </div>
                
                <div className="flex gap-2">
                  {reservation.status === 'pendiente' && onCancelReservation && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCancelReservation(reservation.id)}
                    >
                      Cancelar
                    </Button>
                  )}
                  <Button
                    size="sm"
                    onClick={() => window.location.href = `/tours/${reservation.tourId}`}
                  >
                    Ver Detalles
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ReservationsList;
