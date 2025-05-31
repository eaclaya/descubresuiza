
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import TourImages from "@/components/tours/TourImages";
import TourMap from "@/components/tours/TourMap";
import TourItinerary from "@/components/tours/TourItinerary";
import TourPricing from "@/components/tours/TourPricing";
import TourBookingForm from "@/components/tours/TourBookingForm";
import ReviewsSection from "@/components/ReviewsSection";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/components/AuthContext";
import { useFavoriteTours } from "@/hooks/use-favorite-tours";
import {
  Clock,
  Users,
  MapPin,
  Star,
  Heart,
  Calendar,
  Phone,
  Mail,
  CheckCircle,
  ArrowLeft,
  Share2,
} from "lucide-react";

interface TourDetailProps {
  tourId?: string;
  makeStickyBookingForm?: boolean;
  tourImage?: string;
}

const TourDetail = ({ tourId: propTourId, makeStickyBookingForm = false, tourImage }: TourDetailProps) => {
  const { id } = useParams<{ id: string }>();
  const tourId = propTourId || id || "";
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const { favoriteTours, toggleFavorite } = useFavoriteTours();
  const [isSticky, setIsSticky] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setIsFavorite(favoriteTours.includes(tourId));
  }, [favoriteTours, tourId]);

  useEffect(() => {
    const handleScroll = () => {
      if (makeStickyBookingForm) {
        const scrollY = window.scrollY;
        setIsSticky(scrollY > 600);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [makeStickyBookingForm]);

  const handleFavoriteToggle = () => {
    if (user) {
      toggleFavorite(tourId);
    }
  };

  const shareUrl = () => {
    if (navigator.share) {
      navigator.share({
        title: t(`tours.${tourId}.title`, tourId),
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  // Tour data based on tourId
  const getTourData = () => {
    const baseData = {
      id: tourId,
      title: t(`tours.${tourId}.title`, tourId),
      description: t(`tours.${tourId}.description`, ""),
      duration: t(`tours.${tourId}.duration`, "1 día"),
      maxPeople: 8,
      rating: 4.8,
      reviewCount: 24,
      price: 150,
      location: t(`tours.${tourId}.location`, "Suiza"),
      highlights: [],
      included: [],
      notIncluded: [],
      itinerary: [],
      meetingPoint: t(`tours.${tourId}.meetingPoint`, "Por definir"),
      images: tourImage ? [tourImage] : [],
    };

    return baseData;
  };

  const tour = getTourData();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{tour.title} | Descubre Suiza</title>
        <meta name="description" content={tour.description} />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative">
          <TourImages tourId={tourId} images={tour.images} />
          
          {/* Back Button */}
          <div className="absolute top-4 left-4 z-10">
            <Link to="/tours">
              <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t('common.back')}
              </Button>
            </Link>
          </div>
          
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={shareUrl}
              className="bg-white/90 hover:bg-white"
            >
              <Share2 className="h-4 w-4" />
            </Button>
            
            {user && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleFavoriteToggle}
                className={`bg-white/90 hover:bg-white ${isFavorite ? 'text-red-600' : ''}`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-red-600' : ''}`} />
              </Button>
            )}
          </div>
        </section>

        {/* Tour Info */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{t('tours.featured')}</Badge>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 text-sm font-medium">{tour.rating}</span>
                      <span className="ml-1 text-sm text-gray-600">({tour.reviewCount} {t('reviews.reviews')})</span>
                    </div>
                  </div>
                  
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    {tour.title}
                  </h1>
                  
                  <p className="text-lg text-gray-600 mb-6">
                    {tour.description}
                  </p>
                  
                  {/* Quick Info */}
                  <div className="grid sm:grid-cols-3 gap-4 mb-8">
                    <div className="flex items-center text-gray-700">
                      <Clock className="h-5 w-5 mr-2 text-red-600" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Users className="h-5 w-5 mr-2 text-red-600" />
                      <span>{t('tours.maxPeople', { count: tour.maxPeople })}</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <MapPin className="h-5 w-5 mr-2 text-red-600" />
                      <span>{tour.location}</span>
                    </div>
                  </div>
                </div>

                {/* Itinerary */}
                <TourItinerary tourId={tourId} />
                
                {/* Map */}
                <TourMap tourId={tourId} />
                
                {/* Reviews */}
                <ReviewsSection />
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className={`${makeStickyBookingForm && isSticky ? 'fixed top-20 right-4 w-80 z-50' : ''}`}>
                  <Card className="shadow-lg">
                    <CardContent className="p-6">
                      <TourPricing tourId={tourId} />
                      <TourBookingForm tourId={tourId} />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default TourDetail;
