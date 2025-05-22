import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TourMap from "@/components/tours/TourMap";
import TourItinerary from "@/components/tours/TourItinerary";
import TourImages from "@/components/tours/TourImages";
import TourPricing from "@/components/tours/TourPricing";
import TourBookingForm from "@/components/tours/TourBookingForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarCheck, Clock, MapPin, Users, Star, Heart, Share2, Camera, Compass, Coffee, Sun, Footprints, Bus, PhoneCall, Mail, MessageCircle, ChevronUp, ChevronDown, Languages, Snowflake, CheckCircle2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

export interface TourDetailProps {
  tourId?: string;
  makeStickyBookingForm?: boolean;
  moveBookingFormUp?: boolean;
  tourImage?: string;
}

interface TourData {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  price?: number;
  regularPrice?: number;
  duration: string;
  location?: string;
  maxPeople?: number;
  rating?: number;
  reviewsCount?: number;
  images?: string[];
  mainImage?: string;
  features?: string[];
  lat?: number;
  lng?: number;
  languages?: string[];
  activities?: string[];
  tourPlans?: {
    group?: {
      regular: number;
      discount: number;
    };
    private?: {
      regular: number;
      discount: number;
    };
    photoSession?: {
      regular: number;
      discount: number;
    };
  };
  faq?: Array<{
    question: string;
    answer: string;
  }>;
  stops?: Array<{
    id: string;
    title: string;
    duration: string;
    description: string;
    imageUrl?: string;
    rating?: number;
    reviewCount?: number;
    includesEntry?: boolean;
  }>;
  includedServices?: string[];
  notIncludedServices?: string[];
  tripAdvisorUrl?: string;
}

const getTourData = (tourId: string, t: any): TourData => {
  if (tourId === "pack") {
    return {
      id: "pack",
      title: t("tour.pack.title"),
      subtitle: t("tour.pack.subtitle"),
      description: t("tour.pack.description"),
      duration: "3 días",
      location: "Zúrich, Alpes y Appenzell, Suiza",
      maxPeople: 6,
      rating: 5.0,
      reviewsCount: 8,
      languages: [t("tours.tabs.private"), t("tours.tabs.group"), t("tours.tabs.all")],
      activities: t("tour.pack.activities", { returnObjects: true }),
      mainImage: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
      images: [
        "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png", 
        "/lovable-uploads/9709428b-4943-440c-9352-eeb092e6e4cc.png", 
        "/lovable-uploads/e239a4bd-5a81-4c2f-9048-3b64749b5617.png", 
        "/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png",
        "/lovable-uploads/30b2a5ed-dff6-4442-8dc1-76b7b8596e7d.png",
        "/lovable-uploads/e239379e-0245-4899-a67f-1dca34c1250d.png",
        "/lovable-uploads/387710b6-a3af-4e9a-b1f8-446b7c48d2b2.png",
        "/lovable-uploads/3d24eb01-d79d-4282-b393-25ad958bccf1.png",
        "/lovable-uploads/b9a78f74-eda7-44ce-9086-f969292e4dd1.png"
      ],
      features: t("tour.pack.features", { returnObjects: true }),
      lat: 47.3769,
      lng: 8.5417,
      tourPlans: {
        private: {
          regular: 2550,
          discount: 1850
        },
        photoSession: {
          regular: 3200,
          discount: 2450
        }
      },
      faq: t("tour.pack.faq", { returnObjects: true }),
      stops: t("tour.pack.stops", { returnObjects: true }).map((stop: any, idx: number) => ({
        id: `pack-stop-${idx}`,
        title: stop.title,
        duration: ["8 horas", "10 horas", "9 horas"][idx],
        description: stop.description,
        imageUrl: [
          "/lovable-uploads/30b2a5ed-dff6-4442-8dc1-76b7b8596e7d.png",
          "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
          "/lovable-uploads/9709428b-4943-440c-9352-eeb092e6e4cc.png"
        ][idx],
        rating: [4.9, 4.8, 4.7][idx],
        reviewCount: [28, 22, 16][idx],
        includesEntry: true
      })),
      includedServices: t("tour.pack.includedServices", { returnObjects: true }),
      notIncludedServices: t("tour.pack.notIncludedServices", { returnObjects: true })
    };
  }
  if (tourId === 'zurich') {
    return {
      id: "zurich",
      title: t("tour.zurich.title"),
      subtitle: t("tour.zurich.subtitle"),
      description: t("tour.zurich.description"),
      duration: "8 horas",
      location: "Zúrich, Suiza",
      maxPeople: 7,
      rating: 4.9,
      reviewsCount: 128,
      languages: ["Español", "Inglés", "Alemán"],
      activities: t("tour.zurich.activities", { returnObjects: true }),
      mainImage: "/lovable-uploads/f631900b-3286-4944-b4ad-ccb10ca790c9.png",
      images: [
        "/lovable-uploads/f631900b-3286-4944-b4ad-ccb10ca790c9.png", 
        "/lovable-uploads/fd794002-121c-439b-ade9-bda9c734a8b3.png", 
        "/lovable-uploads/e35a5e2d-b1b7-4de7-a7a1-a70f19a32c4b.png", 
        "/lovable-uploads/db214420-a0c1-488d-b6a5-2cd59508991e.png", 
        "/lovable-uploads/8b9e4e47-c0a9-4a8a-9f2f-38a3969ea18b.png", 
        "/lovable-uploads/53133489-b160-4d46-a2b8-788d35bdf2f6.png", 
        "/lovable-uploads/8af22347-7a90-405e-9a8b-790e7c592700.png"
      ],
      features: t("tour.zurich.features", { returnObjects: true }),
      lat: 47.3769,
      lng: 8.5417,
      tourPlans: {
        group: {
          regular: 195,
          discount: 170
        },
        private: {
          regular: 850,
          discount: 750
        },
        photoSession: {
          regular: 1200,
          discount: 1050
        }
      },
      tripAdvisorUrl: "https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html",
      faq: t("tour.zurich.faq", { returnObjects: true }),
      stops: t("tour.zurich.stops", { returnObjects: true }).map((stop: any, idx: number) => ({
        id: `zurich-stop-${idx}`,
        title: stop.title,
        duration: ["1 hora", "2 horas", "1 hora", "2 horas", "1 hora"][idx],
        description: stop.description,
        imageUrl: [
          "/lovable-uploads/357fa058-ff2e-4ff4-a13c-d27b63b7903a.png",
          "/lovable-uploads/f631900b-3286-4944-b4ad-ccb10ca790c9.png",
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1170&auto=format&fit=crop",
          "/lovable-uploads/b8ae24af-725e-47b9-bcf5-3e2f15767ff9.png",
          "/lovable-uploads/57c8b800-6bb2-4812-ac1e-522e7a66951d.png"
        ][idx],
        rating: [4.8, 4.9, 4.6, 4.7, 4.9][idx],
        reviewCount: [156, 187, 95, 134, 72][idx],
        includesEntry: [true, false, false, true, false][idx]
      })),
      includedServices: t("tour.zurich.includedServices", { returnObjects: true }),
      notIncludedServices: t("tour.zurich.notIncludedServices", { returnObjects: true })
    };
  }
  if (tourId === 'alpes') {
    return {
      id: "alpes",
      title: t("tour.alpes.title"),
      subtitle: t("tour.alpes.subtitle"),
      description: t("tour.alpes.description"),
      duration: "10 horas",
      location: "Región de los Alpes, Suiza",
      maxPeople: 8,
      rating: 4.8,
      reviewsCount: 22,
      languages: ["Español", "Inglés", "Francés", "Alemán"],
      activities: t("tour.alpes.activities", { returnObjects: true }),
      mainImage: "/lovable-uploads/4c9c0c5b-e11b-486c-8fe5-df285ce99659.png",
      images: [
        "/lovable-uploads/4c9c0c5b-e11b-486c-8fe5-df285ce99659.png",
        "/lovable-uploads/02566a08-17d5-4903-ae02-6ec11d45f518.png",
        "/lovable-uploads/90f61e30-78a0-4754-b042-8e6df5c4259d.png",
        "/lovable-uploads/98ba6cb1-00d6-4539-8cd0-9f5683146698.png",
        "/lovable-uploads/69d8fad5-3138-47d7-8727-55e704974751.png",
        "/lovable-uploads/647cedaf-debd-4bbd-876b-f4a3983d8dc6.png",
        "/lovable-uploads/497f7bfa-6ece-4620-8504-9302a4dd706b.png",
        "/lovable-uploads/15aae6ab-8fc7-4232-b4c6-c7b0fd9db706.png",
        "/lovable-uploads/0f0edc74-0995-4a49-8cd0-245b2f5945fd.png"
      ],
      features: t("tour.alpes.features", { returnObjects: true }),
      lat: 46.6546,
      lng: 8.1090,
      tourPlans: {
        group: {
          regular: 250,
          discount: 200
        },
        private: {
          regular: 1100,
          discount: 950
        },
        photoSession: {
          regular: 1400,
          discount: 1250
        }
      },
      faq: t("tour.alpes.faq", { returnObjects: true }),
      stops: t("tour.alpes.stops", { returnObjects: true }).map((stop: any, idx: number) => ({
        id: `alpes-stop-${idx}`,
        title: stop.title,
        duration: ["1.5 horas", "2 horas", "2.5 horas", "2 horas"][idx],
        description: stop.description,
        imageUrl: [
          "/lovable-uploads/0f0edc74-0995-4a49-8cd0-245b2f5945fd.png",
          "/lovable-uploads/d11a3339-359e-4f27-ba32-bf529db915b4.png",
          "/lovable-uploads/90f61e30-78a0-4754-b042-8e6df5c4259d.png",
          "/lovable-uploads/69d8fad5-3138-47d7-8727-55e704974751.png"
        ][idx],
        rating: [4.7, 4.8, 4.9, 4.9][idx],
        reviewCount: [89, 104, 132, 156][idx],
        includesEntry: [false, true, false, false][idx]
      })),
      includedServices: t("tour.alpes.includedServices", { returnObjects: true }),
      notIncludedServices: t("tour.alpes.notIncludedServices", { returnObjects: true })
    };
  }
  if (tourId === 'appenzell') {
    return {
      id: "appenzell",
      title: t("tour.appenzell.title"),
      subtitle: t("tour.appenzell.subtitle"),
      description: t("tour.appenzell.description"),
      duration: "9 horas",
      location: "Appenzell, Suiza",
      maxPeople: 7,
      rating: 4.7,
      reviewsCount: 16,
      languages: ["Español", "Inglés", "Alemán"],
      activities: t("tour.appenzell.activities", { returnObjects: true }),
      mainImage: "/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png",
      images: [
        "/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png",
        "/lovable-uploads/e26957ee-4a8f-4c4b-9922-58f0406399f0.png",
        "/lovable-uploads/206648a2-3c73-4407-a679-47d7eb763a51.png",
        "/lovable-uploads/48825854-afed-4b9b-84c2-349da716daac.png",
        "/lovable-uploads/fe8995d3-1cfc-4c5d-9fc6-9c37c004a1dd.png"
      ],
      features: t("tour.appenzell.features", { returnObjects: true }),
      lat: 47.3333,
      lng: 9.4000,
      tourPlans: {
        group: {
          regular: 205,
          discount: 180
        },
        private: {
          regular: 850,
          discount: 750
        },
        photoSession: {
          regular: 1200,
          discount: 1050
        }
      },
      faq: t("tour.appenzell.faq", { returnObjects: true }),
      stops: t("tour.appenzell.stops", { returnObjects: true }).map((stop: any, idx: number) => ({
        id: `appenzell-stop-${idx}`,
        title: stop.title,
        duration: ["2 horas", "2.5 horas", "1.5 horas", "2 horas"][idx],
        description: stop.description,
        imageUrl: [
          "/lovable-uploads/206648a2-3c73-4407-a679-47d7eb763a51.png",
          "/lovable-uploads/e26957ee-4a8f-4c4b-9922-58f0406399f0.png",
          "/lovable-uploads/fe8995d3-1cfc-4c5d-9fc6-9c37c004a1dd.png",
          "/lovable-uploads/48825854-afed-4b9b-84c2-349da716daac.png"
        ][idx],
        rating: [4.8, 4.7, 4.6, 4.9][idx],
        reviewCount: [67, 93, 71, 108][idx],
        includesEntry: [true, false, true, true][idx]
      })),
      includedServices: t("tour.appenzell.includedServices", { returnObjects: true }),
      notIncludedServices: t("tour.appenzell.notIncludedServices", { returnObjects: true })
    };
  }
  return {
    id: "default",
    title: "Tour no encontrado",
    description: "Lo sentimos, el tour que buscas no está disponible actualmente.",
    duration: "N/A",
    features: []
  };
};

const TourDetail: React.FC<TourDetailProps> = ({
  tourId: propsTourId,
  makeStickyBookingForm = false,
  moveBookingFormUp = false,
  tourImage
}) => {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const params = useParams();
  const {
    toast
  } = useToast();
  const tourId = propsTourId || params.tourId || "";
  const [tour, setTour] = useState<TourData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [activeTab, setActiveTab] = useState("descripcion");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      const tourData = getTourData(tourId, t);
      
      if (tourImage && tourData) {
        tourData.mainImage = tourImage;
      }
      
      setTour(tourData);
    } catch (error) {
      console.error("Error al cargar los datos del tour:", error);
    } finally {
      setLoading(false);
    }
  }, [tourId, tourImage]);

  if (loading) {
    return <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </main>
        <Footer />
      </div>;
  }

  if (!tour) {
    return <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="text-center py-10">
            <h1 className="text-3xl font-bold text-red-600">{t('tours.notFound')}</h1>
            <p className="mt-4 text-gray-600">{t('tours.tourNotExistsOrRemoved')}</p>
            <Button className="mt-6">
              <Link to="/tours">{t('tours.viewAllTours')}</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>;
  }

  // Build canonical URL based on the current language
  const canonicalUrl = `https://descubresuiza.com${currentLanguage.code !== 'es' ? '/' + currentLanguage.code : ''}/tours/${tourId}`;

  return <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{tour.title} | {currentLanguage.code === 'es' ? 'Descubre Suiza' : 'Discover Switzerland'}</title>
        <meta name="description" content={tour.description.substring(0, 160)} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="es" href={`https://descubresuiza.com/tours/${tourId}`} />
        <link rel="alternate" hrefLang="en" href={`https://descubresuiza.com/en/tours/${tourId}`} />
      </Helmet>
      
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-[10px]">
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">{tour.title}</h1>
            {tour.subtitle && <p className="mt-2 text-xl text-gray-600">{tour.subtitle}</p>}
            
            <div className="flex flex-wrap items-center gap-4 mt-4">
              {tour.duration && <div className="flex items-center text-gray-600">
                  <Clock className="w-5 h-5 mr-1" />
                  <span>{tour.duration}</span>
                </div>}
              
              {tour.location && <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-1" />
                  <span>{tour.location}</span>
                </div>}
              
              {tour.maxPeople && <div className="flex items-center text-gray-600">
                  <Users className="w-5 h-5 mr-1" />
                  <span>{t('tours.maxPeople', {count: tour.maxPeople})}</span>
                </div>}
              
              {tour.languages && tour.languages.length > 0 && <div className="flex items-center text-gray-600">
                  <Languages className="w-5 h-5 mr-1" />
                  <span>{tour.languages.join(", ")}</span>
                </div>}
              
              {tour.rating && <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.floor(tour.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />)}
                  </div>
                  <span className="ml-1 text-gray-600">
                    {tour.rating.toFixed(1)} {tour.reviewsCount && `(${tour.reviewsCount})`}
                  </span>
                </div>}
                
              <a 
                href="https://www.tripadvisor.es/Attraction_Review-g188113-d27492357-Reviews-Descubre_Suiza-Zurich.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center text-green-600 hover:text-green-800 transition-colors"
              >
                <span>{t('tours.viewOnTripadvisor')}</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {tour.images && <TourImages images={tour.images} title={tour.title} />}
              
              <Tabs defaultValue="descripcion" value={activeTab} onValueChange={setActiveTab} className="mb-8">
                <TabsList className="w-full grid grid-cols-3 mb-4 my-[15px]">
                  <TabsTrigger value="descripcion">{t('tours.tabs.description')}</TabsTrigger>
                  <TabsTrigger value="itinerario">{t('tours.tabs.itinerary')}</TabsTrigger>
                  <TabsTrigger value="incluido">{t('tours.tabs.included')}</TabsTrigger>
                </TabsList>
                
                <TabsContent value="descripcion" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('tours.aboutThisTour')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <div className={`prose max-w-none ${!showFullDescription ? "line-clamp-5" : ""}`}>
                          <p>{tour.description}</p>
                        </div>
                        {tour.description.length > 300 && <button onClick={() => setShowFullDescription(!showFullDescription)} className="flex items-center mt-2 text-red-600 hover:text-red-800 font-medium">
                            {showFullDescription ? 
                              <>{t('tours.showLess')} <ChevronUp className="ml-1 w-4 h-4" /></> : 
                              <>{t('tours.showMore')} <ChevronDown className="ml-1 w-4 h-4" /></>
                            }
                          </button>}
                      </div>
                      
                      {tour.features && tour.features.length > 0 && <div className="mt-6">
                          <h3 className="font-semibold text-lg mb-3">{t('tours.tourFeatures')}</h3>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {tour.features.map((feature, index) => <li key={index} className="flex items-start">
                                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </li>)}
                          </ul>
                        </div>}
                    </CardContent>
                  </Card>
                  
                  {tour.activities && tour.activities.length > 0 && <Card>
                      <CardHeader>
                        <CardTitle>{t('tours.activities')}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {tour.activities.map((activity, index) => <Badge key={index} variant="secondary" className="text-sm py-1.5">
                              {activity}
                            </Badge>)}
                        </div>
                      </CardContent>
                    </Card>}
                  
                  {tour.location && <Card>
                      <CardHeader>
                        <CardTitle>{t('tours.location')}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {tour.lat && tour.lng && <TourMap lat={tour.lat} lng={tour.lng} zoom={10} />}
                      </CardContent>
                    </Card>}
                  
                  {tour.faq && tour.faq.length > 0 && <Card>
                      <CardHeader>
                        <CardTitle>{t('tours.faq')}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {tour.faq.map((faq, index) => <Collapsible key={index} className="border-b pb-2 last:border-b-0">
                              <CollapsibleTrigger className="flex justify-between items-center w-full py-2 text-left font-medium hover:text-red-600">
                                {faq.question}
                                <ChevronDown className="w-5 h-5" />
                              </CollapsibleTrigger>
                              <CollapsibleContent className="pt-2 pb-4 text-gray-600">
                                {faq.answer}
                              </CollapsibleContent>
                            </Collapsible>)}
                        </div>
                      </CardContent>
                    </Card>}
                </TabsContent>
                
                <TabsContent value="itinerario" id="itinerario">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('tours.detailedItinerary')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {tour.stops && tour.stops.length > 0 ? 
                        <TourItinerary stops={tour.stops} /> : 
                        <p className="text-gray-600 italic">{t('tours.noItineraryInfo')}</p>
                      }
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="incluido">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('tours.tourIncludes')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h3 className="font-semibold text-lg mb-3 flex items-center text-green-600">
                            <CheckCircle2 className="w-5 h-5 mr-2" />
                            {t('tours.included')}
                          </h3>
                          {tour.includedServices && tour.includedServices.length > 0 ? 
                            <ul className="space-y-2">
                              {tour.includedServices.map((service, index) => 
                                <li key={index} className="flex items-start">
                                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                  <span>{service}</span>
                                </li>
                              )}
                            </ul> : 
                            <p className="text-gray-500 italic">{t('tours.noInfoAvailable')}</p>
                          }
                        </div>
                        
                        <div>
                          <h3 className="font-semibold text-lg mb-3 flex items-center text-gray-500">
                            <ChevronDown className="w-5 h-5 mr-2" />
                            {t('tours.notIncluded')}
                          </h3>
                          {tour.notIncludedServices && tour.notIncludedServices.length > 0 ? 
                            <ul className="space-y-2">
                              {tour.notIncludedServices.map((service, index) => 
                                <li key={index} className="flex items-start text-gray-600">
                                  <span className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5">-</span>
                                  <span>{service}</span>
                                </li>
                              )}
                            </ul> : 
                            <p className="text-gray-500 italic">{t('tours.noInfoAvailable')}</p>
                          }
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
            
            <div className="lg:col-span-1">
              <Card className={`${makeStickyBookingForm ? 'lg:sticky lg:top-6' : ''}`}>
                <CardHeader className="pb-3">
                  <CardTitle>{t('tours.bookThisTour')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {tour.tourPlans && (
                    <TourPricing 
                      tourPlans={tour.tourPlans} 
                      tourId={tour.id} 
                      tourTitle={tour.title} 
                      tourImage={tour.mainImage || tourImage}
                    />
                  )}
                  
                  <TourBookingForm 
                    tourId={tour.id} 
                    tourTitle={tour.title}
                    tourImage={tour.mainImage || tourImage}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>;
};

export default TourDetail;
