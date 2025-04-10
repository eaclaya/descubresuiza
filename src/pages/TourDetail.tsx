
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Clock, Users, Star, CheckCircle2 } from "lucide-react";
import AddToCartButton from "@/components/tours/AddToCartButton";
import TourItinerary, { TourStop } from "@/components/tours/TourItinerary";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

// Define props interface for the component
export interface TourDetailProps {
  tourId?: string;
  makeStickyBookingForm?: boolean;
  tourImage?: string;
}

interface Tour {
  id: string;
  title: string;
  description: string;
  image_url: string;
  images?: string[];
  price: number;
  regularPrice?: number;
  duration: string;
  difficulty: "easy" | "moderate" | "challenging";
  category: string;
  city: string;
  location?: string;
  features?: string[];
  max_people?: number;
  rating?: number;
  reviewsCount?: number;
  type?: string;
  available_dates?: string[];
  created_at?: string;
  detailed_description?: string;
  updated_at?: string;
}

interface TourPlan {
  id: string;
  name: string;
  regularPrice: number;
  discountPrice: number;
}

const TourDetail: React.FC<TourDetailProps> = ({ tourId, makeStickyBookingForm, tourImage }) => {
  const { tourId: urlTourId } = useParams<{ tourId: string }>();
  const activeTourId = tourId || urlTourId;
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<TourPlan | null>(null);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  useEffect(() => {
    const fetchTour = async () => {
      setLoading(true);
      try {
        // Mock data for demonstration
        const mockTour: Tour = {
          id: "zurich",
          title: "Tour de Zúrich",
          description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura, gastronomía y naturaleza en un tour inolvidable por la ciudad...",
          image_url: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
          images: [
            "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
            "https://images.unsplash.com/photo-1589395937772-f67057e233d1?q=80&w=2274&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1623341214825-9f4f963727da?q=80&w=2070&auto=format&fit=crop"
          ],
          price: 170,
          regularPrice: 195,
          duration: "1 día",
          difficulty: "moderate",
          category: "cultural",
          city: "zurich",
          location: "Zúrich",
          features: [
            "Visita a las Cascadas del Rin",
            "Recorrido a pie por Zúrich",
            "Visita a la Fábrica de Chocolate Lindt",
            "Guía local experto",
            "Transporte incluido",
            "Seguro de viaje"
          ],
          max_people: 7,
          rating: 4.9,
          reviewsCount: 28,
          type: "grupal",
          available_dates: ["2024-08-15", "2024-08-22", "2024-08-29"],
          created_at: "2024-02-01T10:00:00.000Z",
          detailed_description: "Este tour te llevará a descubrir los lugares más emblemáticos de Zúrich, desde sus históricas calles hasta sus impresionantes paisajes naturales. Incluye visitas a las Cascadas del Rin, un recorrido a pie por el casco antiguo y una visita a la Fábrica de Chocolate Lindt.",
          updated_at: "2024-02-15T14:30:00.000Z"
        };

        setTour(mockTour);
      } catch (error) {
        console.error("Error fetching tour:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTour();
  }, [tourId]);

  const tourPlans: TourPlan[] = [
    {
      id: "group",
      name: "Tour en Grupo",
      regularPrice: tour?.regularPrice || 195,
      discountPrice: tour?.price || 170,
    },
    {
      id: "private",
      name: "Tour Privado",
      regularPrice: 850,
      discountPrice: 750,
    },
    {
      id: "photoSession",
      name: "Tour con Sesión de Fotos",
      regularPrice: 1200,
      discountPrice: 1050,
    },
  ];

  const handlePlanSelection = (plan: TourPlan) => {
    setSelectedPlan(plan);
  };

  const visibleFeatures = showAllFeatures ? tour?.features : tour?.features?.slice(0, 3);

  // Fix the TourStop items by adding the required 'day' property
  const tourStops = [
    {
      day: 1,
      id: "stop1",
      title: "Cascadas del Rin",
      duration: "2 horas",
      description: "Visitaremos las impresionantes Cascadas del Rin, las cataratas más grandes de Europa. Podrás acercarte a las cataratas en barco para experimentar de cerca la fuerza de la naturaleza.",
      imageUrl: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=2232&auto=format&fit=crop",
      rating: 4.8,
      reviewCount: 34,
      includesEntry: true
    },
    {
      day: 2,
      id: "stop2",
      title: "Casco Antiguo de Zúrich",
      duration: "3 horas",
      description: "Recorrido a pie por el casco antiguo de Zúrich, donde descubriremos la historia de la ciudad a través de sus calles medievales, iglesias y plazas históricas.",
      imageUrl: "https://images.unsplash.com/photo-1589395937772-f67057e233d1?q=80&w=2274&auto=format&fit=crop",
      rating: 4.9,
      reviewCount: 42
    },
    {
      day: 3,
      id: "stop3",
      title: "Fábrica de Chocolate Lindt",
      duration: "2 horas",
      description: "Visita guiada a la Casa del Chocolate Lindt, donde conoceremos el proceso de elaboración del famoso chocolate suizo y podremos degustar diferentes variedades.",
      imageUrl: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?q=80&w=2070&auto=format&fit=crop",
      rating: 4.7,
      reviewCount: 29,
      includesEntry: true
    }
  ];

  if (loading || !tour) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner text-red-500"></span>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{tour.title} | Descubre Suiza</title>
        <meta name="description" content={tour.description} />
        <meta name="keywords" content={`${tour.title}, tour suiza, visita zurich`} />
      </Helmet>

      <Header />

      <main className="bg-white">
        <section className="relative">
          <div className="relative h-[60vh] md:h-[75vh] overflow-hidden">
            <div className="absolute inset-0">
              <img
                src={tour.image_url}
                alt={tour.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 md:p-12 text-white">
              <motion.h1
                className="text-3xl md:text-5xl font-bold mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {tour.title}
              </motion.h1>
              <motion.p
                className="text-lg md:text-xl opacity-90"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {tour.city}, Suiza
              </motion.p>
            </div>
          </div>
        </section>

        <section className="container mx-auto mt-8 px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <Card className="mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center text-gray-600 text-sm mb-4 gap-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {tour.duration}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {tour.location || "Suiza"}
                    </div>
                    {tour.max_people && (
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        Máx. {tour.max_people}
                      </div>
                    )}
                  </div>

                  <p className="text-gray-700 mb-4">{tour.detailed_description || tour.description}</p>

                  <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-2">Qué incluye</h3>
                    <ul className="list-none pl-0">
                      {visibleFeatures?.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-600 mb-1">
                          <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                          {feature}
                        </li>
                      ))}
                      {tour.features && tour.features.length > 3 && (
                        <button
                          onClick={() => setShowAllFeatures(!showAllFeatures)}
                          className="text-red-600 hover:text-red-700 focus:outline-none text-sm"
                        >
                          {showAllFeatures ? "Ver menos" : "Ver todo"}
                        </button>
                      )}
                    </ul>
                  </div>

                  {tour.rating && tour.rating > 0 && (
                    <div className="flex items-center mb-4">
                      <Star className="h-5 w-5 mr-1 text-yellow-400 fill-yellow-400" />
                      <span className="text-gray-700 font-semibold">{tour.rating.toFixed(1)}</span>
                      {tour.reviewsCount && <span className="text-gray-500 ml-1">({tour.reviewsCount} valoraciones)</span>}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card id="itinerario" className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-semibold mb-4">Itinerario del Tour</h2>
                  <TourItinerary stops={tourStops} />
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-semibold mb-4">Reserva tu Tour</h2>
                  <div className="mb-4">
                    <p className="text-gray-600">Selecciona el plan que mejor se adapte a ti:</p>
                    <Tabs defaultValue={tourPlans[0].id} className="mt-2">
                      <TabsList className="grid grid-cols-3">
                        {tourPlans.map((plan) => (
                          <TabsTrigger
                            key={plan.id}
                            value={plan.id}
                            className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
                            onClick={() => handlePlanSelection(plan)}
                          >
                            {plan.name}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                      {tourPlans.map((plan) => (
                        <TabsContent key={plan.id} value={plan.id} className="mt-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-700 font-semibold">Precio:</span>
                            <div>
                              <span className="text-red-600 text-lg font-bold">{plan.discountPrice} CHF</span>
                              {plan.regularPrice !== plan.discountPrice && (
                                <span className="text-gray-500 line-through ml-2">{plan.regularPrice} CHF</span>
                              )}
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Disfruta de este increíble tour con el plan {plan.name}.
                          </p>
                        </TabsContent>
                      ))}
                    </Tabs>
                  </div>

                  <AddToCartButton
                    tourId={tour.id}
                    tourTitle={tour.title}
                    plan={selectedPlan || tourPlans[0]}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default TourDetail;
