
import { useState } from "react";
import { Calendar, MapPin, Clock, User, AlertCircle, CreditCard, Ticket, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";
import { Reservation } from "@/hooks/use-reservations";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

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
  const [showQRCode, setShowQRCode] = useState<string | null>(null);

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

  const handleShowQR = (reservationId: string) => {
    setShowQRCode(reservationId);
  };

  const handleDownloadTicket = (reservation: Reservation) => {
    // Simulación de descarga de ticket
    toast.success("Ticket descargado correctamente");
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

  const getFormattedDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long',
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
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
    <div className="space-y-6">
      {reservations.map((reservation) => (
        <Card key={reservation.id} className={reservation.status === "cancelada" ? "opacity-75" : ""}>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-lg sm:text-xl">{reservation.title}</CardTitle>
                <CardDescription>
                  Reserva <span className="font-mono">{reservation.id.substring(0, 8)}</span>
                </CardDescription>
              </div>
              <Badge className={`px-3 py-1 text-xs ${getStatusColor(reservation.status)}`}>
                {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <img 
                src={reservation.image} 
                alt={reservation.title}
                className="h-36 w-full sm:w-40 object-cover rounded"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
              <div className="flex-1 space-y-3">
                <div className="bg-gray-50 p-3 rounded-md space-y-2">
                  <div className="flex items-center text-sm text-gray-700">
                    <Calendar className="mr-2 h-4 w-4 text-red-600" />
                    <span className="font-medium">{getFormattedDate(reservation.date)}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-700">
                    <MapPin className="mr-2 h-4 w-4 text-red-600" />
                    <span>{reservation.location}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-700">
                    <Clock className="mr-2 h-4 w-4 text-red-600" />
                    <span>Hora: {reservation.time}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-700">
                    <Users className="mr-2 h-4 w-4 text-red-600" />
                    <span>{reservation.people} {reservation.people === 1 ? 'persona' : 'personas'}</span>
                  </div>
                </div>
                
                <Separator className="my-3" />
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center text-sm">
                    <CreditCard className="mr-2 h-4 w-4 text-green-600" />
                    <span className="text-green-800">Pago completo</span>
                  </div>
                  <span className="text-lg font-bold">CHF {reservation.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap justify-end gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate(`/tours/${reservation.tour_id}`)}
            >
              Ver tour
            </Button>
            
            {reservation.status === "confirmada" && (
              <>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleShowQR(reservation.id)}
                >
                  <Ticket className="mr-1 h-4 w-4" />
                  Ver QR
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleDownloadTicket(reservation)}
                >
                  Descargar ticket
                </Button>
                
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={() => handleCancelClick(reservation.id)}
                >
                  Cancelar reserva
                </Button>
              </>
            )}
            
            {reservation.status === "pendiente" && (
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={() => handleCancelClick(reservation.id)}
              >
                Cancelar reserva
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}

      {/* Dialog para confirmar cancelación */}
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

      {/* Dialog para mostrar código QR */}
      <Dialog open={!!showQRCode} onOpenChange={() => setShowQRCode(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Código QR de tu reserva</DialogTitle>
            <DialogDescription>
              Muestra este código al guía el día de tu tour
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-center py-4">
            <div className="bg-white p-4 rounded-md border">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=reservation-${showQRCode}`}
                alt="QR Code"
                className="h-48 w-48"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowQRCode(null)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
