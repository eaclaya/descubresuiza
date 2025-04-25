import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users, Star, Globe } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { TourMap } from "@/components/tours/TourMap";
import SwissProgressBar from "@/components/SwissProgressBar";
import { organizationSchema, breadcrumbTourSchema } from "@/utils/schemaData";
import ImageGallery from "@/components/ImageGallery";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toursData } from "@/data/tours";

interface TourDetailProps {
  tourId: string;
  makeStickyBookingForm?: boolean;
  tourImage?: string;
}

const TourDetail = ({ tourId, makeStickyBookingForm = false, tourImage }: TourDetailProps) => {
  const { tourId: paramTourId } = useParams<{ tourId: string }>();
  const currentTourId = tourId || paramTourId;
  const tour = toursData.find((tour) => tour.id === currentTourId);
  const [isBookingFormSticky, setIsBookingFormSticky] = useState(makeStickyBookingForm);
  const [activeTab, setActiveTab] = useState("descripcion");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTourId]);

  if (!tour) {
    return (
      <div className="min-h-screen flex flex-col">
        <Helmet>
          <title>Tour no encontrado | Descubre Suiza</title>
          <meta name="description" content="El tour que buscas no existe." />
        </Helmet>
        <Header />
        <main className="flex-grow container mx-auto py-12 px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Tour no encontrado</h1>
            <p className="text-gray-600">Lo sentimos, el tour que estás buscando no existe.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const {
    title,
    description,
    duration,
    location,
    max_people,
    rating,
    reviewsCount,
    images,
    price,
    lat,
    lng,
    zoom,
    features
  } = tour;

  const breadcrumbSchema = breadcrumbTourSchema(title);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{title} | Descubre Suiza</title>
        <meta name="description" content={description} />
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="relative">
          <div className="relative h-[450px] md:h-[600px] overflow-hidden">
            <img
              src={tourImage || images?.[0] || "/placeholder.svg"}
              alt={title}
              className="absolute w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white">
              <h1 className="text-3xl md:text-5xl font-bold mb-2">{title}</h1>
              <p className="text-sm md:text-lg">{description}</p>
            </div>
          </div>
        </section>
        
        <section className="py-6 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-gray-600" />
                  <span className="text-gray-700">Idiomas disponibles:</span>
                  <span className="font-medium">Español, Inglés, Francés, Italiano, Árabe</span>
                </div>
                <a
                  href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-600 hover:text-red-600"
                >
                  <Star className="h-5 w-5" />
                  <span>Ver reseñas en TripAdvisor</span>
                </a>
              </div>
              
              <div className="flex items-center gap-4">
                {location && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-gray-600" />
                    <span>Duración: {duration}</span>
                  </div>
                )}
                {max_people && (
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-gray-600" />
                    <span>Max. {max_people} personas</span>
                  </div>
                )}
                {rating && reviewsCount && (
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span>{rating} ({reviewsCount} reviews)</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Image Gallery and Description */}
            <div className="md:order-1">
              <ImageGallery images={images || []} />

              <div className="mt-8">
                <Tabs defaultValue="descripcion" value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="bg-white shadow-md rounded-full p-1 w-full flex justify-center">
                    <TabsTrigger value="descripcion" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white">Descripción</TabsTrigger>
                    <TabsTrigger value="itinerario" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white">Itinerario</TabsTrigger>
                    <TabsTrigger value="caracteristicas" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white">Características</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="descripcion" className="mt-4">
                    <h2 className="text-2xl font-bold mb-4">Descripción del Tour</h2>
                    <p className="text-gray-700">{description}</p>
                  </TabsContent>
                  
                  <TabsContent value="itinerario" className="mt-4">
                    <h2 className="text-2xl font-bold mb-4">Itinerario</h2>
                    <p className="text-gray-700">El itinerario detallado del tour estará disponible pronto.</p>
                  </TabsContent>
                  
                  <TabsContent value="caracteristicas" className="mt-4">
                    <h2 className="text-2xl font-bold mb-4">Características del Tour</h2>
                    <ul className="list-disc list-inside text-gray-700">
                      {features && features.length > 0 ? (
                        features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))
                      ) : (
                        <li>Características no disponibles.</li>
                      )}
                    </ul>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            {/* Right Column: Booking Form */}
            <div className={`md:order-2 ${isBookingFormSticky ? 'sticky top-[80px]' : ''}`}>
              <BookingForm tourId={tourId} price={price} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TourDetail;
