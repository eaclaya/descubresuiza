
import { useNavigate } from "react-router-dom";
import { Calendar, MapPin, Clock, User, AlertCircle, Star, Download, MessageSquare, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Reservation } from "@/hooks/use-reservations";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { motion } from "framer-motion";

interface HistoryListProps {
  completedReservations: Reservation[];
  loading: boolean;
}

export function HistoryList({ completedReservations, loading }: HistoryListProps) {
  const navigate = useNavigate();
  const [selectedTourId, setSelectedTourId] = useState<string | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  const handleDownloadCertificate = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setShowCertificate(true);
  };

  const downloadPDF = () => {
    // Simulación de descarga
    toast.success("Certificado descargado correctamente");
    setShowCertificate(false);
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

  if (completedReservations.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="text-center py-12">
          <CardContent className="flex flex-col items-center">
            <div className="bg-blue-50 p-4 rounded-full mb-4">
              <Award className="h-16 w-16 text-blue-400" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">No tienes viajes completados</h2>
            <p className="text-gray-500 mb-6">Aquí aparecerán tus experiencias una vez que hayas realizado tu primer tour.</p>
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
      {completedReservations.map((reservation) => (
        <motion.div key={reservation.id} variants={item}>
          <Card className="overflow-hidden border-blue-100 hover:shadow transition-all duration-300">
            {/* Barra superior de estado */}
            <div className="bg-blue-600 h-2 w-full"></div>
            
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>{reservation.title}</CardTitle>
                  <CardDescription>
                    Completado el {new Date(reservation.date).toLocaleDateString('es-ES', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </CardDescription>
                </div>
                <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                  Completado
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative h-32 sm:h-32 w-full sm:w-32 rounded-md overflow-hidden bg-gray-100">
                  <img 
                    src={reservation.image} 
                    alt={reservation.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/placeholder.svg";
                    }}
                  />
                  
                  {/* Badge puntos obtenidos */}
                  <div className="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center">
                    +100 pts
                  </div>
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="mr-2 h-4 w-4 text-blue-600" />
                      <span>{new Date(reservation.date).toLocaleDateString('es-ES', { 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      })}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="mr-2 h-4 w-4 text-blue-600" />
                      <span>{reservation.location}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="mr-2 h-4 w-4 text-blue-600" />
                      <span>{reservation.time}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <User className="mr-2 h-4 w-4 text-blue-600" />
                      <span>{reservation.people} {reservation.people === 1 ? 'persona' : 'personas'}</span>
                    </div>
                  </div>
                  
                  <div className="mt-2">
                    <div className="bg-gray-50 p-2 rounded-md border border-gray-100">
                      <p className="text-sm text-gray-600 mb-1 font-medium">Tu valoración del tour</p>
                      <div className="flex items-center">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${i < 5 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 ml-2">Excelente</span>
                      </div>
                    </div>
                  </div>
                  
                  <Separator className="my-3" />
                  
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total pagado:</span>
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
                Ver Tour
              </Button>
              
              <Button 
                variant="outline" 
                size="sm"
                className="border-blue-600 text-blue-700 hover:bg-blue-50"
                onClick={() => handleDownloadCertificate(reservation)}
              >
                <Download className="mr-1 h-4 w-4" />
                Certificado
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate(`/review/${reservation.tour_id}`)}
              >
                <MessageSquare className="mr-1 h-4 w-4" />
                Dejar Reseña
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      ))}

      {/* Dialog para certificado */}
      <Dialog open={showCertificate} onOpenChange={setShowCertificate}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Certificado de Participación</DialogTitle>
          </DialogHeader>
          {selectedReservation && (
            <div className="p-6 border rounded-md bg-gray-50 text-center">
              <div className="border-4 border-red-700 p-6 rounded bg-white shadow-inner">
                <div className="flex justify-center mb-4">
                  <img 
                    src="/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png" 
                    alt="Logo Descubre Suiza" 
                    className="h-16"
                  />
                </div>
                <h2 className="text-2xl font-serif text-red-800 mb-2">Certificado de Participación</h2>
                <p className="text-gray-600 mb-4">Este documento certifica que</p>
                <p className="text-xl font-semibold mb-4">Usuario</p>
                <p className="text-gray-600 mb-4">ha completado con éxito el tour</p>
                <p className="text-lg font-bold mb-4 text-red-800">{selectedReservation.title}</p>
                <p className="text-gray-600 mb-1">el día {new Date(selectedReservation.date).toLocaleDateString('es-ES', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}</p>
                <div className="mt-8 pt-4 border-t border-gray-200">
                  <p className="italic text-sm text-gray-500">Descubre Suiza Experience</p>
                </div>
                <div className="mt-4">
                  <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=certification-authentic&color=C31529" 
                    alt="Certificate QR" 
                    className="h-16 w-16 mx-auto"
                  />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCertificate(false)}>
              Cancelar
            </Button>
            <Button onClick={downloadPDF}>
              Descargar PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
