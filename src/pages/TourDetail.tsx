import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Users, Star, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import ImageGallery from "@/components/ImageGallery";
import BookingForm from "@/components/BookingForm";
import ReviewsSection from "@/components/ReviewsSection";
import { useTourData } from "./hooks/useTourData";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/components/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { addToFavorites, removeFromFavorites, useFavoriteTours } from "@/hooks/use-favorite-tours";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";

// Definición de la interfaz para las props del componente
interface TourDetailProps {
  tourId?: string;
  makeStickyBookingForm?: boolean;
  tourImage?: string;
}

const TourDetail = ({ tourId: propTourId, makeStickyBookingForm = false, tourImage }: TourDetailProps) => {
  const { tourId: paramTourId } = useParams<{ tourId: string }>();
  const tourId = propTourId || paramTourId;
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [isFavorite, setIsFavorite] = useState(false);
  const bookingFormRef = useRef<HTMLDivElement>(null);
  
  // Fetch de datos del tour
  const { tour, loading, error, tourPrices } = useTourData(tourId);
  
  // Hook para manejar los tours favoritos
  const { favoriteTours, loading: favoritesLoading } = useFavoriteTours();
  
  useEffect(() => {
    if (tourId && favoriteTours) {
      const isTourFavorite = favoriteTours.some(favTour => favTour.id === tourId);
      setIsFavorite(isTourFavorite);
    }
  }, [tourId, favoriteTours]);
  
  // Formatear el precio con la localización actual
  const formatPrice = (price: number) => {
    return price.toLocaleString(i18n.language === 'es' ? 'es-ES' : 'en-US', {
      style: 'currency',
      currency: 'CHF',
    });
  };
  
  // Manejador para agregar/remover de favoritos
  const handleFavoriteToggle = async () => {
    if (!user) {
      toast({
        title: t('favorites.loginRequired'),
        description: t('favorites.loginDescription'),
      });
      navigate('/login');
      return;
    }
    
    if (!tour) return;
    
    try {
      if (isFavorite) {
        await removeFromFavorites(tourId);
        toast({
          title: t('favorites.removed'),
          description: t('favorites.tourRemoved'),
        });
      } else {
        await addToFavorites(tour);
        toast({
          title: t('favorites.added'),
          description: t('favorites.tourAdded'),
        });
      }
      setIsFavorite(!isFavorite);
    } catch (err) {
      console.error("Error toggling favorite:", err);
      toast({
        title: t('favorites.error'),
        description: t('favorites.errorDescription'),
        variant: "destructive",
      });
    }
  };
  
  // Opciones para el carrusel de imágenes
  const imageOptions = {
    buttons: true,
    thumbnails: true,
    autoplay: true,
    interval: 5000,
  };
  
  // Opciones para el mapa
  const mapOptions = {
    zoom: 12,
    scrollwheel: false,
    dragPan: false,
    keyboard: false,
    touchZoom: false,
    doubleClickZoom: false,
  };
  
  // Scroll al formulario de reserva
  const scrollToBookingForm = () => {
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageLayout>
      <Helmet>
        <title>{tour?.title || t('tours.tourNotFound')} | Descubre Suiza</title>
        <meta name="description" content={tour?.description || t('tours.tourNotExistsOrRemoved')} />
        <meta property="og:title" content={`${tour?.title} | Descubre Suiza`} />
        <meta property="og:description" content={tour?.description} />
        <meta property="og:image" content={tourImage || tour?.image_url} />
        <meta property="og:type" content="product" />
        
        {/* Datos estructurados para SEO */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": tour?.title,
            "image": [
              tourImage || tour?.image_url
            ],
            "description": tour?.description,
            "sku": tourId,
            "brand": "Descubre Suiza",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": tour?.rating,
              "bestRating": "5",
              "worstRating": "1",
              "ratingCount": tour?.reviewsCount
            },
            "offers": {
              "@type": "Offer",
              "url": `https://descubresuiza.com/tours/${tourId}`,
              "priceCurrency": "CHF",
              "price": tour?.price,
              "availability": "https://schema.org/InStock",
              "seller": {
                "@type": "Organization",
                "name": "Descubre Suiza"
              }
            }
          })}
        </script>
      </Helmet>

      <main className="flex-grow">
        {loading ? (
          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <Skeleton className="w-full h-64 rounded-xl" />
                  <div className="mt-4 space-y-2">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-6 w-1/2" />
                  </div>
                </div>
                <div>
                  <Skeleton className="w-full h-48 rounded-xl" />
                  <div className="mt-4 space-y-2">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-6 w-1/2" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : error ? (
          <section className="py-12">
            <div className="container mx-auto px-4 text-center">
              <AlertCircle className="mx-auto h-10 w-10 text-red-500 mb-4" />
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">{t('tours.tourNotFound')}</h2>
              <p className="text-gray-600 mb-6">{t('tours.tourNotExistsOrRemoved')}</p>
              <Link to="/tours">
                <Button>{t('tours.viewAllTours')}</Button>
              </Link>
            </div>
          </section>
        ) : (
          <>
            {/* Hero Section */}
            <section className="relative">
              <div className="relative h-[50vh] md:h-[75vh] overflow-hidden">
                <ImageGallery images={tour?.images || [tourImage || tour?.image_url]} options={imageOptions} />
              </div>
              
              <div className="absolute top-4 left-4 z-20">
                <Button variant="outline" size="icon" onClick={() => navigate(-1)}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-4.28 9.22a.75.75 0 000 1.06l3 3a.75.75 0 101.06-1.06l-1.72-1.72h5.69a.75.75 0 000-1.5h-5.69l1.72-1.72a.75.75 0 00-1.06-1.06l-3 3z" clipRule="evenodd" />
                  </svg>
                  <span className="sr-only">{t('tours.back')}</span>
                </Button>
              </div>
              
              <div className="absolute top-4 right-4 z-20">
                <Button 
                  variant={isFavorite ? "destructive" : "outline"} 
                  size="icon" 
                  onClick={handleFavoriteToggle}
                  disabled={favoritesLoading}
                >
                  <Star className="h-5 w-5" />
                  <span className="sr-only">{t(isFavorite ? 'favorites.remove' : 'favorites.add')}</span>
                </Button>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent text-white p-6 md:p-12">
                <motion.h1 
                  className="text-2xl md:text-4xl font-bold mb-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {tour?.title}
                </motion.h1>
                <motion.p 
                  className="text-sm md:text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {tour?.description}
                </motion.p>
              </div>
            </section>
            
            {/* Tour Details Section */}
            <section className="py-12">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left Column - Tour Information */}
                  <div>
                    <div className="mb-8">
                      <h2 className="text-xl font-semibold text-gray-800 mb-4">{t('tours.details')}</h2>
                      <div className="flex items-center text-gray-600 mb-2">
                        <CalendarDays className="mr-2 h-5 w-5" />
                        <span>{t('tours.duration')}: {tour?.duration}</span>
                      </div>
                      <div className="flex items-center text-gray-600 mb-2">
                        <MapPin className="mr-2 h-5 w-5" />
                        <span>{t('tours.location')}: {tour?.location}</span>
                      </div>
                      <div className="flex items-center text-gray-600 mb-2">
                        <Users className="mr-2 h-5 w-5" />
                        <span>{t('tours.maxPeople')}: {tour?.max_people}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Star className="mr-2 h-5 w-5 text-yellow-500" />
                        <span>{t('tours.rating')}: {tour?.rating} ({tour?.reviewsCount} {t('tours.reviews')})</span>
                      </div>
                    </div>
                    
                    {/* Features List */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">{t('tours.features')}</h3>
                      <ul className="list-none pl-0">
                        {tour?.features?.map((feature, index) => (
                          <li key={index} className="flex items-center text-gray-600 mb-1">
                            <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* Right Column - Booking Form */}
                  <div ref={bookingFormRef}>
                    <BookingForm tourId={tourId} tourPrices={tourPrices} />
                  </div>
                </div>
              </div>
            </section>
            
            {/* Sticky Booking Form */}
            {makeStickyBookingForm && (
              <div className="sticky bottom-0 left-0 w-full bg-white border-t border-gray-200 py-4 px-4 sm:px-6 md:hidden">
                <div className="container mx-auto">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold" onClick={scrollToBookingForm}>
                    {t('tours.bookNow')} - {formatPrice(tour?.price || 0)}
                  </Button>
                </div>
              </div>
            )}
            
            {/* Reviews Section */}
            <Separator className="my-8" />
            <ReviewsSection tourId={tourId} />
          </>
        )}
      </main>
      
      <Footer />
    </PageLayout>
  );
};

export default TourDetail;
