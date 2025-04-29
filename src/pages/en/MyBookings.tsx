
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
import { useTranslation } from "@/context/LanguageContext";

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

// Sample data to display in the interface
const dummyReservations: Reservation[] = [
  {
    id: "res-001",
    title: "Zurich Tour",
    date: "2025-05-15",
    status: "confirmada",
    location: "Zurich, Switzerland",
    time: "09:00",
    people: 2,
    price: 149,
    image: "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png"
  },
  {
    id: "res-002",
    title: "Swiss Alps Excursion",
    date: "2025-06-20",
    status: "pendiente",
    location: "Interlaken, Switzerland",
    time: "08:30",
    people: 3,
    price: 249,
    image: "/lovable-uploads/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png"
  }
];

export default function MyBookings() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useTranslation();

  useEffect(() => {
    // In a real implementation, we would load the user's reservations from the API
    const fetchReservations = async () => {
      try {
        // Simulate data loading
        setTimeout(() => {
          setReservations(dummyReservations);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error("Error loading reservations:", error);
        setLoading(false);
      }
    };

    if (user) {
      fetchReservations();
    } else {
      navigate("/en/login");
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

  const getStatusText = (status: string) => {
    return t.myBookings.status[status as keyof typeof t.myBookings.status];
  };

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <Helmet>
        <html lang="en" />
        <title>My Bookings | Discover Switzerland</title>
        <meta 
          name="description" 
          content="Manage your bookings and tours with Discover Switzerland" 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/my-bookings" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/mis-reservas" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/my-bookings" />
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 border-l-4 border-red-600 pl-4 mb-8">
          {t.myBookings.title}
        </h1>

        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="mb-8">
            <TabsTrigger value="all">{t.myBookings.tabs.all}</TabsTrigger>
            <TabsTrigger value="confirmada">{t.myBookings.tabs.confirmed}</TabsTrigger>
            <TabsTrigger value="pendiente">{t.myBookings.tabs.pending}</TabsTrigger>
            <TabsTrigger value="completada">{t.myBookings.tabs.completed}</TabsTrigger>
            <TabsTrigger value="cancelada">{t.myBookings.tabs.cancelled}</TabsTrigger>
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
                          <CardDescription>Booking #{reservation.id}</CardDescription>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                          {getStatusText(reservation.status)}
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
                            <span>{new Date(reservation.date).toLocaleDateString('en-US', { 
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
                            <span>{reservation.people} {reservation.people === 1 ? 'person' : 'people'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Separator className="my-4" />
                      
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{t.myBookings.details.totalPaid}</span>
                        <span className="text-lg font-bold">CHF {reservation.price.toFixed(2)}</span>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" size="sm" onClick={() => navigate(`/en/tour/${reservation.id}`)}>
                        {t.myBookings.details.viewDetails}
                      </Button>
                      
                      {(reservation.status === "confirmada" || reservation.status === "pendiente") && (
                        <Button variant="destructive" size="sm">
                          {t.myBookings.details.cancelBooking}
                        </Button>
                      )}
                      
                      {reservation.status === "completada" && (
                        <Button variant="outline" size="sm">
                          {t.myBookings.details.rateExperience}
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
                    {t.myBookings.noBookings.title} {activeTab !== "all" ? `${activeTab}s` : ""}
                  </h2>
                  <p className="text-gray-500 mb-6">
                    {t.myBookings.noBookings.description}
                  </p>
                  <Button 
                    className="bg-red-600 hover:bg-red-700 text-white"
                    onClick={() => navigate("/en/tours")}
                  >
                    {t.myBookings.noBookings.button}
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
