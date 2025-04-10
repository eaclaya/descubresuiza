import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTourDetailData } from "@/hooks/useTourDetailData";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Settings,
  Clock,
  Users,
  Star,
  Check,
  MapPin,
  CalendarClock,
  Compass,
  Heart,
  Map,
  Mail,
  Phone,
  Link as LinkIcon
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { BookingForm } from "@/components/BookingForm";
import TourImages from "@/components/tours/TourImages";

interface TourDetailProps {
  tourId?: string;
  makeStickyBookingForm?: boolean;
  tourImage?: string;
  forceImageRefresh?: boolean;
}

const TourDetail = ({ 
  tourId: propTourId, 
  makeStickyBookingForm = false,
  tourImage,
  forceImageRefresh = false
}: TourDetailProps) => {
  const params = useParams<{ tourId: string }>();
  const id = propTourId || params.tourId;
  const navigate = useNavigate();
  const { tour, loading, error } = useTourDetailData(id);
  const [activeGalleryImage, setActiveGalleryImage] = useState(0);
  const [imageTimestamp, setImageTimestamp] = useState(Date.now());
  
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Force image refresh if requested
    if (forceImageRefresh) {
      setImageTimestamp(Date.now());
    }
  }, [id, forceImageRefresh]);
  
  // If there's an explicit tour image provided, use it
  const mainImageUrl = tourImage || 
    (tour?.images && tour.images.length > 0 ? tour.images[0] : 
     (tour?.image_url || "/placeholder.svg"));
  
  // Add timestamp for cache busting
  const imageWithTimestamp = `${mainImageUrl}?t=${imageTimestamp}`;
  
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <LoadingScreen />
        <Footer />
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Error al cargar el tour</h2>
            <p className="text-gray-600">No se pudo encontrar el tour solicitado.</p>
            <Button onClick={() => navigate("/tours")}>Volver a la lista de tours</Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Helmet>
          <title>{tour.title} | Descubre Suiza</title>
          <meta name="description" content={tour.description} />
          {/* Puedes añadir más meta tags según sea necesario */}
        </Helmet>
        
        <section className="bg-gradient-to-b from-white to-blue-50 pt-28 pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-2/3">
                <TourImages images={tour.images || [tour.image_url || "/placeholder.svg"]} title={tour.title} />
                
                <div className="mt-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">{tour.title}</h1>
                  <div className="flex items-center space-x-2 mb-4">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>{tour.duration}</span>
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span>{tour.location || "Suiza"}</span>
                    {tour.max_people && (
                      <>
                        <Users className="h-4 w-4 text-gray-500" />
                        <span>Máx. {tour.max_people} personas</span>
                      </>
                    )}
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed">{tour.description}</p>
                  
                  <Separator className="my-6" />
                  
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-900">Características destacadas</h2>
                    <ul className="list-none space-y-2">
                      {tour.features?.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-600">
                          <Check className="h-4 w-4 mr-2 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/3">
                <Card className={`shadow-md ${makeStickyBookingForm ? 'sticky top-4' : ''}`}>
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Reserva tu tour</h2>
                    <BookingForm tourId={id} />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Información de contacto</h2>
              <p className="text-gray-600">¿Tienes alguna pregunta? ¡Contáctanos!</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Mail className="h-5 w-5 text-red-500" />
                    <h3 className="text-lg font-semibold">Email</h3>
                  </div>
                  <p className="text-gray-600">Envíanos un correo electrónico a:</p>
                  <a href="mailto:info@descubresuiza.com" className="text-red-600 hover:underline">info@descubresuiza.com</a>
                </CardContent>
              </Card>
              
              <Card className="shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Phone className="h-5 w-5 text-red-500" />
                    <h3 className="text-lg font-semibold">Teléfono</h3>
                  </div>
                  <p className="text-gray-600">Llámanos al:</p>
                  <a href="tel:+41767460707" className="text-red-600 hover:underline">+41 76 746 07 07</a>
                </CardContent>
              </Card>
              
              <Card className="shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <LinkIcon className="h-5 w-5 text-red-500" />
                    <h3 className="text-lg font-semibold">Sitio Web</h3>
                  </div>
                  <p className="text-gray-600">Visita nuestra página web:</p>
                  <a href="https://descubresuiza.com" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">descubresuiza.com</a>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default TourDetail;
