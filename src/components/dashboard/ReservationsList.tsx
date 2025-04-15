
import { useState } from "react";
import { Calendar, MapPin, Clock, User, AlertCircle, CreditCard, Ticket, Users, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";
import { Reservation } from "@/hooks/use-reservations";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { motion } from "framer-motion";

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
  
  const getStatusIcon = (status: string) => {
    switch(status) {
      case "confirmada": return <Check className="h-4 w-4" />;
      case "pendiente": return <Clock className="h-4 w-4" />;
      case "cancelada": return <X className="h-4 w-4" />;
      case "completada": return <Check className="h-4 w-4" />;
      default: return null;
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
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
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
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="text-center py-12">
          <CardContent className="flex flex-col items-center">
            <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="h-8 w-8 text-gray-400" />
            </div>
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
      </motion.div>
    );
  }

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {reservations.map((reservation) => (
        <motion.div key={reservation.id} variants={item}>
          <Card className={reservation.status === "cancelada" ? "opacity-75 overflow-hidden" : "overflow-hidden"}>
            {/* Barra de estado en la parte superior */}
            <div className={`h-1 w-full ${
              reservation.status === "confirmada" ? "bg-green-500" :
              reservation.status === "pendiente" ? "bg-yellow-500" :
              reservation.status === "cancelada" ? "bg-red-500" : "bg-gray-300"
            }`}></div>
            
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-lg sm:text-xl">{reservation.title}</CardTitle>
                  <CardDescription className="flex items-center">
                    <span className="font-mono mr-2">{reservation.id.substring(0, 8)}</span>
                    <Badge className={`px-2 py-0.5 text-xs ${getStatusColor(reservation.status)} flex items-center gap-1`}>
                      {getStatusIcon(reservation.status)}
                      {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                    </Badge>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative h-36 w-full sm:w-40 overflow-hidden rounded-md bg-gray-100">
                  <img 
                    src={reservation.image} 
                    alt={reservation.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/placeholder.svg";
                    }}
                  />
                  {reservation.status === "cancelada" && (
                    <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                      <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium transform -rotate-12 text-sm">
                        Cancelada
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex-1 space-y-3">
                  <div className="bg-gray-50 p-3 rounded-md space-y-2 border border-gray-100">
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
            
            <CardFooter className="flex flex-wrap justify-end gap-2 pt-2 bg-gray-50">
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
                    className="border-green-600 text-green-700 hover:bg-green-50"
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
        </motion.div>
      ))}

      {/* Dialog para confirmar cancelación */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>¿Estás seguro de cancelar esta reserva?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. La reserva se marcará como cancelada.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-yellow-50 p-4 rounded-md border border-yellow-200 text-yellow-800 text-sm mt-2">
            <p className="flex items-start">
              <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
              <span>
                De acuerdo con nuestra política de cancelación, podrías recibir un reembolso parcial dependiendo de la antelación con que canceles. Consulta los términos y condiciones para más detalles.
              </span>
            </p>
          </div>
          <DialogFooter className="mt-4">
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
            <div className="bg-white p-4 rounded-md border shadow-inner">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=reservation-${showQRCode}&color=C31529`}
                alt="QR Code"
                className="h-48 w-48"
              />
              <p className="text-center text-sm mt-3 font-mono">RES-{showQRCode?.substring(0, 8)}</p>
            </div>
          </div>
          <div className="bg-blue-50 p-3 rounded border border-blue-100 text-sm text-blue-700 text-center">
            <p>Este código es único para tu reserva</p>
            <p className="text-xs mt-1 text-blue-600">Tienes acceso ilimitado desde tu teléfono</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowQRCode(null)}>
              Cerrar
            </Button>
            <Button onClick={() => {
              toast.success("Código QR guardado en tu galería");
              setShowQRCode(null);
            }}>
              Guardar QR
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
