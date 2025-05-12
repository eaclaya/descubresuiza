
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Calendar, MapPin, Clock, User, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/components/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

interface Reservation {
  id: string;
  title: string;
  date: string;
  status: "confirmada" | "pendiente" | "cancelada" | "completada";
  location: string;
  time: string;
  people: number;
  price: number;
  image: string;
}

// Datos de ejemplo para mostrar en la interfaz
const dummyReservations: Reservation[] = [
  {
    id: "res-001",
    title: "Tour por Zúrich",
    date: "2025-05-15",
    status: "confirmada",
    location: "Zúrich, Suiza",
    time: "09:00",
    people: 2,
    price: 149,
    image: "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png"
  },
  {
    id: "res-002",
    title: "Excursión Alpes Suizos",
    date: "2025-06-20",
    status: "pendiente",
    location: "Interlaken, Suiza",
    time: "08:30",
    people: 3,
    price: 249,
    image: "/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png"
  }
];

export default function MisReservas() {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // En una implementación real, aquí cargaríamos las reservas del usuario desde la API
    const fetchReservations = async () => {
      try {
        // Simulamos una carga de datos
        setTimeout(() => {
          setReservations(dummyReservations);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error("Error al cargar reservas:", error);
        setLoading(false);
      }
    };

    if (user) {
      fetchReservations();
    } else {
      navigate("/login");
    }
  }, [user, navigate]);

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

  const getStatusTranslation = (status: string) => {
    switch(status) {
      case "confirmada": return t('reservations.confirmed');
      case "pendiente": return t('reservations.pending');
      case "cancelada": return t('reservations.canceled');
      case "completada": return t('reservations.completed');
      default: return status;
    }
  };

  // Prepare base paths based on language
  const langPrefix = currentLanguage.code === 'es' ? '' : `/${currentLanguage.code}`;
  const toursPath = `${langPrefix}/tours`;

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <Helmet>
        <title>{t('reservations.myBookings')} | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Gestiona tus reservas y tours con Descubre Suiza" 
        />
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 border-l-4 border-red-600 pl-4 mb-8">
          {t('reservations.myBookings')}
        </h1>

        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="mb-8">
            <TabsTrigger value="all">{t('reservations.all')}</TabsTrigger>
            <TabsTrigger value="confirmada">{t('reservations.confirmed')}</TabsTrigger>
            <TabsTrigger value="pendiente">{t('reservations.pending')}</TabsTrigger>
            <TabsTrigger value="completada">{t('reservations.completed')}</TabsTrigger>
            <TabsTrigger value="cancelada">{t('reservations.canceled')}</TabsTrigger>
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
            ) : filteredReservations.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredReservations.map((reservation) => (
                  <Card key={reservation.id}>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle>{reservation.title}</CardTitle>
                          <CardDescription>{t('reservations.booking')} #{reservation.id}</CardDescription>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                          {getStatusTranslation(reservation.status)}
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
                            <span>{new Date(reservation.date).toLocaleDateString(currentLanguage.code === 'en' ? 'en-US' : 'es-ES', { 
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
                            <span>{reservation.people} {reservation.people === 1 ? t('reservations.person') : t('reservations.people')}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Separator className="my-4" />
                      
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{t('reservations.totalPaid')}:</span>
                        <span className="text-lg font-bold">CHF {reservation.price.toFixed(2)}</span>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" size="sm" onClick={() => navigate(`${langPrefix}/tour/${reservation.id}`)}>
                        {t('reservations.viewDetails')}
                      </Button>
                      
                      {(reservation.status === "confirmada" || reservation.status === "pendiente") && (
                        <Button variant="destructive" size="sm">
                          {t('reservations.cancelBooking')}
                        </Button>
                      )}
                      
                      {reservation.status === "completada" && (
                        <Button variant="outline" size="sm">
                          {t('reservations.rateExperience')}
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="text-center py-12">
                <CardContent className="flex flex-col items-center">
                  <AlertCircle className="h-16 w-16 text-gray-400 mb-4" />
                  <h2 className="text-2xl font-semibold mb-2">
                    {activeTab !== "all" 
                      ? t('reservations.noBookingsOfType', { type: getStatusTranslation(activeTab) })
                      : t('reservations.noBookings')
                    }
                  </h2>
                  <p className="text-gray-500 mb-6">{t('reservations.exploreOurTours')}</p>
                  <Button 
                    className="bg-red-600 hover:bg-red-700 text-white"
                    onClick={() => navigate(toursPath)}
                  >
                    {t('reservations.viewAvailableTours')}
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
