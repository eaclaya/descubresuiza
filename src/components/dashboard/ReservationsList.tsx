
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, AlertTriangle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { SITE_DOMAIN } from "@/utils/constants";

interface Reservation {
  id: string;
  tourId: string;
  tourName: string;
  date: string;
  time: string;
  people: number;
  status: "pendiente" | "confirmada" | "completada" | "cancelada";
  price: number;
  imageUrl?: string;
  location: string;
  meetingPoint?: string;
}

interface ReservationsListProps {
  reservations: Reservation[];
  loading: boolean;
  onCancelReservation: (id: string) => void;
  compact?: boolean;
}

export const ReservationsList: React.FC<ReservationsListProps> = ({ 
  reservations, 
  loading, 
  onCancelReservation,
  compact = false
}) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const handleCancelReservation = (id: string) => {
    if (window.confirm("¿Estás seguro de que deseas cancelar esta reserva?")) {
      onCancelReservation(id);
      toast({
        title: "Reserva cancelada",
        description: "Tu reserva ha sido cancelada exitosamente.",
        duration: 5000,
      });
    }
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pendiente":
        return <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-200">Pendiente</Badge>;
      case "confirmada":
        return <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">Confirmada</Badge>;
      case "completada":
        return <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200">Completada</Badge>;
      case "cancelada":
        return <Badge variant="outline" className="bg-gray-50 text-gray-600 border-gray-200">Cancelada</Badge>;
      default:
        return <Badge variant="outline">Desconocido</Badge>;
    }
  };
  
  const viewTour = (tourId: string) => {
    navigate(`/tours/${tourId}`);
  };
  
  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }
  
  if (reservations.length === 0) {
    return (
      <div className={`text-center ${compact ? "py-4" : "py-10"}`}>
        <p className="text-gray-500">No tienes reservas activas.</p>
      </div>
    );
  }
  
  const renderReservationCard = (reservation: Reservation) => {
    const isPending = reservation.status === "pendiente";
    const isConfirmed = reservation.status === "confirmada";
    const isUpcoming = isPending || isConfirmed;
    
    const dateObj = new Date(reservation.date);
    const formattedDate = new Intl.DateTimeFormat('es-ES', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    }).format(dateObj);
    
    // Si es compacto, mostrar versión simplificada
    if (compact) {
      return (
        <div key={reservation.id} className="flex items-center gap-4">
          <div className={`h-14 w-2 rounded-full ${
            isPending ? 'bg-amber-400' : isConfirmed ? 'bg-green-500' : 'bg-blue-500'
          }`} />
          <div className="min-w-0 flex-1">
            <p className="font-medium truncate">{reservation.tourName}</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{formattedDate}</span>
              <span>•</span>
              <Clock className="h-3 w-3" /> 
              <span>{reservation.time}</span>
            </div>
          </div>
          <div className="flex shrink-0">
            {getStatusBadge(reservation.status)}
          </div>
        </div>
      );
    }
    
    // Versión completa de la tarjeta de reserva
    return (
      <Card key={reservation.id} className="mb-4 overflow-hidden">
        <div className="flex flex-col sm:flex-row">
          {/* Imagen del tour (si existe) */}
          {reservation.imageUrl && (
            <div className="sm:w-1/4 h-48 sm:h-auto">
              <img 
                src={`${SITE_DOMAIN}${reservation.imageUrl}`}
                alt={reservation.tourName}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          {/* Contenido principal */}
          <CardContent className={`flex-1 p-6 ${!reservation.imageUrl ? 'w-full' : ''}`}>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">{reservation.tourName}</h3>
                    {getStatusBadge(reservation.status)}
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{reservation.location}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                    <div className="text-sm">
                      <p className="text-muted-foreground">Fecha</p>
                      <p className="font-medium">{formattedDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-gray-500" />
                    <div className="text-sm">
                      <p className="text-muted-foreground">Hora</p>
                      <p className="font-medium">{reservation.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-gray-500" />
                    <div className="text-sm">
                      <p className="text-muted-foreground">Personas</p>
                      <p className="font-medium">{reservation.people}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 mr-2 text-gray-500"
                    >
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Precio</p>
                      <p className="font-medium">{reservation.price.toLocaleString('es-ES', { style: 'currency', currency: 'CHF' })}</p>
                    </div>
                  </div>
                </div>
                
                {reservation.meetingPoint && (
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <p className="text-sm text-muted-foreground">Punto de encuentro:</p>
                    <p className="text-sm">{reservation.meetingPoint}</p>
                  </div>
                )}
              </div>
              
              <div className="shrink-0 flex flex-col gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => viewTour(reservation.tourId)}
                >
                  Ver Tour
                </Button>
                
                {isUpcoming && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                    onClick={() => handleCancelReservation(reservation.id)}
                  >
                    Cancelar
                  </Button>
                )}
              </div>
            </div>
            
            {isPending && (
              <div className="mt-4 flex items-center p-3 bg-amber-50 rounded-md border border-amber-100">
                <AlertTriangle className="h-5 w-5 text-amber-500 mr-3 flex-shrink-0" />
                <p className="text-sm text-amber-800">
                  Esta reserva está pendiente de confirmación. Recibirás un correo cuando sea confirmada.
                </p>
              </div>
            )}
          </CardContent>
        </div>
      </Card>
    );
  };
  
  return (
    <div className="space-y-4">
      {reservations.map(renderReservationCard)}
    </div>
  );
};

export default ReservationsList;
