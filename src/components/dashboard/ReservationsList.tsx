
import { useState } from "react";
import { Calendar, MapPin, Clock, User, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";
import { Reservation } from "@/hooks/use-reservations";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface ReservationsListProps {
  reservations: Reservation[];
  loading: boolean;
  onCancelReservation: (id: string) => Promise<boolean>;
}

export function ReservationsList({ reservations, loading, onCancelReservation }: ReservationsListProps) {
  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReservationId, setSelectedReservationId] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const handleCancelClick = (id: string) => {
    setSelectedReservationId(id);
    setIsDialogOpen(true);
  };

  const confirmCancel = async () => {
    if (!selectedReservationId) return;
    
    setCancelling(true);
    const success = await onCancelReservation(selectedReservationId);
    setCancelling(false);
    
    if (success) {
      setIsDialogOpen(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "confirmada": return "bg-green-100 text-green-800";
      case "pendiente": return "bg-yellow-100 text-yellow-800";
      case "cancelada": return "bg-red-100 text-red-800";
      case "completada": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2].map(i => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4">
                <Skeleton className="h-24 w-24 rounded" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-full" />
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

  if (reservations.length === 0) {
    return (
      <Card className="text-center py-12">
        <CardContent className="flex flex-col items-center">
          <AlertCircle className="h-16 w-16 text-gray-400 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">No tienes reservas</h2>
          <p className="text-gray-500 mb-6">Explora nuestros tours y experiencias para tu próxima aventura en Suiza.</p>
          <Button 
            className="bg-red-600 hover:bg-red-700 text-white"
            onClick={() => navigate("/tours")}
          >
            Ver Tours Disponibles
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {reservations.map((reservation) => (
        <Card key={reservation.id}>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>{reservation.title}</CardTitle>
                <CardDescription>Reserva #{reservation.id.substring(0, 8)}</CardDescription>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-4">
              <img 
                src={reservation.image} 
                alt={reservation.title}
                className="h-24 w-24 object-cover rounded"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="mr-2 h-4 w-4" />
                  <span>{new Date(reservation.date).toLocaleDateString('es-ES', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin className="mr-2 h-4 w-4" />
                  <span>{reservation.location}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="mr-2 h-4 w-4" />
                  <span>{reservation.time}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <User className="mr-2 h-4 w-4" />
                  <span>{reservation.people} {reservation.people === 1 ? 'persona' : 'personas'}</span>
                </div>
              </div>
            </div>
            
            <Separator className="my-4" />
            
            <div className="flex justify-between items-center">
              <span className="font-medium">Total pagado:</span>
              <span className="text-lg font-bold">CHF {reservation.price.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate(`/tours/${reservation.tour_id}`)}
            >
              Ver detalles
            </Button>
            
            {(reservation.status === "confirmada" || reservation.status === "pendiente") && (
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={() => handleCancelClick(reservation.id)}
              >
                Cancelar reserva
              </Button>
            )}
            
            {reservation.status === "completada" && (
              <Button variant="outline" size="sm" onClick={() => navigate(`/review/${reservation.tour_id}`)}>
                Valorar experiencia
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Estás seguro de cancelar esta reserva?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. La reserva se marcará como cancelada.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={cancelling}>
              Volver
            </Button>
            <Button 
              variant="destructive" 
              onClick={confirmCancel}
              disabled={cancelling}
            >
              {cancelling ? "Cancelando..." : "Confirmar cancelación"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
