
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Calendar, MapPin, Clock, User, AlertCircle, FileCheck, FileX, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "@/components/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";
import { useReservations, Reservation } from "@/hooks/use-reservations";
import { toast } from "sonner";
import Footer from "@/components/Footer";

export default function MisReservas() {
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { reservations, loading, error, cancelReservation } = useReservations();

  const filteredReservations = activeTab === "all" 
    ? reservations
    : reservations.filter(res => res.status === activeTab);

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
      case "confirmada": return <FileCheck className="h-4 w-4" />;
      case "pendiente": return <Clock className="h-4 w-4" />;
      case "cancelada": return <FileX className="h-4 w-4" />;
      case "completada": return <Package className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const handleCancelReservation = async (reservationId: string) => {
    if (window.confirm("¿Estás seguro de que deseas cancelar esta reserva?")) {
      const success = await cancelReservation(reservationId);
      if (success) {
        // El toast ya se maneja dentro de la función cancelReservation
      }
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="container mx-auto px-4 py-8 mt-16 flex-grow">
        <Helmet>
          <title>Mis Reservas | Descubre Suiza</title>
          <meta 
            name="description" 
            content="Gestiona tus reservas y tours con Descubre Suiza" 
          />
        </Helmet>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 border-l-4 border-red-600 pl-4 mb-8">
            Mis Reservas
          </h1>

          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="mb-8 grid-cols-5 grid sm:flex sm:w-auto">
              <TabsTrigger value="all">Todas</TabsTrigger>
              <TabsTrigger value="confirmada">Confirmadas</TabsTrigger>
              <TabsTrigger value="pendiente">Pendientes</TabsTrigger>
              <TabsTrigger value="completada">Completadas</TabsTrigger>
              <TabsTrigger value="cancelada">Canceladas</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              {loading ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
              ) : error ? (
                <Card className="text-center py-8 bg-red-50 border-red-200">
                  <CardContent>
                    <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-red-700 mb-2">Error al cargar las reservas</h3>
                    <p className="text-red-600 mb-4">{error}</p>
                    <Button 
                      variant="outline" 
                      onClick={() => window.location.reload()}
                    >
                      Intentar de nuevo
                    </Button>
                  </CardContent>
                </Card>
              ) : filteredReservations.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredReservations.map((reservation, index) => (
                    <motion.div
                      key={reservation.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow border-gray-200">
                        <CardHeader className="bg-gray-50">
                          <div className="flex justify-between items-center">
                            <div>
                              <CardTitle className="text-lg text-gray-800">{reservation.title}</CardTitle>
                              <CardDescription className="text-sm">
                                Reserva #{reservation.id.substring(0, 8)}
                              </CardDescription>
                            </div>
                            <span 
                              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)} flex items-center gap-1`}
                            >
                              {getStatusIcon(reservation.status)}
                              {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-4">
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
                            <span className="text-lg font-bold text-red-600">CHF {reservation.price.toFixed(2)}</span>
                          </div>
                        </CardContent>
                        <CardFooter className="flex justify-between bg-gray-50 border-t">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => navigate(`/tour/${reservation.tour_id}`)}
                          >
                            Ver detalles
                          </Button>
                          
                          {(reservation.status === "confirmada" || reservation.status === "pendiente") && (
                            <Button 
                              variant="destructive" 
                              size="sm"
                              onClick={() => handleCancelReservation(reservation.id)}
                            >
                              Cancelar reserva
                            </Button>
                          )}
                          
                          {reservation.status === "completada" && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="text-blue-600 border-blue-200"
                              onClick={() => {
                                toast.success("Descargando certificado de viaje...");
                                // Aquí iría la lógica real de descarga
                                setTimeout(() => {
                                  toast.info("El certificado ha sido descargado");
                                }, 1500);
                              }}
                            >
                              Descargar certificado
                            </Button>
                          )}
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <Card className="text-center py-12">
                  <CardContent className="flex flex-col items-center">
                    <AlertCircle className="h-16 w-16 text-gray-400 mb-4" />
                    <h2 className="text-2xl font-semibold mb-2">No tienes reservas {activeTab !== "all" ? `${activeTab}s` : ""}</h2>
                    <p className="text-gray-500 mb-6">Explora nuestros tours y experiencias para tu próxima aventura en Suiza.</p>
                    <Button 
                      className="bg-red-600 hover:bg-red-700 text-white"
                      onClick={() => navigate("/tours")}
                    >
                      Ver Tours Disponibles
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
