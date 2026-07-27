import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/components/AuthContext";
import { apiClient } from "@/lib/api-client";
import { useTourDetail } from "./hooks/useTourDetail";

import Footer from "@/components/Footer";
import { 
  Clock, 
  MapPin, 
  Users, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  AlertCircle,
  CreditCard,
  Mail
} from "lucide-react";

const getTomorrowDateString = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const TourDetailPageV2: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const currentLang = i18n.language;
  const isEn = currentLang === "en";

  const { tour, loading, error } = useTourDetail(slug || "");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"desc" | "itinerary" | "included">("desc");
  
  // Booking Form State
  const minBookingDate = getTomorrowDateString();
  const [tourOption, setTourOption] = useState<"group" | "private" | "photoSession">("group");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [showGuestEdit, setShowGuestEdit] = useState(false);
  const [bookingDate, setBookingDate] = useState(minBookingDate);
  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedPlan = tour?.tourPlans?.[tourOption];
  const isDirectPayment = selectedPlan?.allowDirectPayment ?? false;

  useEffect(() => {
    if (tour?.tourPlans) {
      if (tour.tourPlans.group) {
        setTourOption("group");
      } else if (tour.tourPlans.private) {
        setTourOption("private");
      } else if (tour.tourPlans.photoSession) {
        setTourOption("photoSession");
      }
    }
  }, [tour]);

  const getPlanPrice = () => {
    if (!tour || !tour.tourPlans) return null;
    const plan = tour.tourPlans[tourOption];
    if (!plan) return null;

    const totalParticipants = adults + children;

    if (plan.pricingMode === 'manual' && plan.manualPrices) {
      const groupSize = Math.max(1, Math.min(8, totalParticipants));
      const prices = plan.manualPrices as any;
      const price = prices[String(groupSize)];
      if (price !== undefined && price !== null) {
        return {
          total: Number(price),
          pricingMode: 'manual',
          perPerson: Number(price) / totalParticipants
        };
      }
    }

    // The API serialises decimals as strings, so coerce before doing any arithmetic
    const adultPrice = Number(plan.adultPrice ?? plan.regular ?? 0);
    const childPrice = Number(plan.childPrice ?? plan.discount ?? adultPrice);
    const total = (adultPrice * adults) + (childPrice * children);

    return {
      total,
      pricingMode: 'per_person',
      adultPrice,
      childPrice
    };
  };

  const priceDetails = getPlanPrice();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (user) {
      setFullName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#fafafa]">
        <main className="flex-grow flex items-center justify-center pt-28">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !tour) {
    return (
      <div className="min-h-screen flex flex-col bg-[#fafafa]">
        <main className="flex-grow max-w-4xl mx-auto px-6 py-28 text-center space-y-6">
          <h1 className="text-3xl font-light text-neutral-900">{t('tours.notFound', 'Tour no encontrado')}</h1>
          <p className="text-neutral-500 font-light">{t('tours.tourNotExistsOrRemoved', 'Lo sentimos, el tour que buscas no existe o ha sido eliminado.')}</p>
          <Link 
            to="/tours" 
            className="inline-block bg-neutral-950 text-white font-semibold text-xs tracking-widest uppercase py-3.5 px-8 rounded-xl hover:bg-red-600 transition-colors"
          >
            {t('tours.viewAllTours', 'Ver todos los tours')}
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const images = tour.images && tour.images.length > 0 
    ? tour.images.map((img: any) => typeof img === 'string' ? img : img.image_url) 
    : [tour.featured_image_url || "/placeholder.svg"];
  
  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Submit Handler
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsSubmitting(true);

    if (!bookingDate || bookingDate < minBookingDate) {
      setErrorMessage(isEn ? "Please select a date starting from tomorrow." : "Por favor, seleccione una fecha a partir de mañana.");
      setIsSubmitting(false);
      return;
    }

    try {
      const payload = {
        customer_name: fullName.trim(),
        customer_email: email.trim(),
        customer_phone: phone.trim() || null,
        notes: null,
        items: [
          {
            tour_id: tour.id,
            tour_date: bookingDate,
            participants: adults + children,
            adults,
            children,
            plan_type: tourOption,
            participant_details: [],
            special_requests: `Plan V2: ${tourOption === "group" ? "Group Tour" : "Private Tour"}`
          }
        ]
      };

      let response;
      if (user) {
        response = await apiClient.createOrder(payload);
      } else {
        response = await apiClient.createGuestOrder(payload);
      }

      const order = (response as any)?.data ?? response;

      if (order?.stripe_payment_link && isDirectPayment) {
        // Persist the email so the payment-success page can look up the guest order on return
        if (!user) {
          sessionStorage.setItem('guest_order_email', email.trim());
        }
        setSuccessMessage(
          isEn 
            ? "Booking created! Redirecting to secure checkout..." 
            : "¡Reserva creada! Redirigiendo al pago seguro..."
        );
        setTimeout(() => {
          window.location.href = order.stripe_payment_link;
        }, 1000);
        return;
      }

      setSuccessMessage(
        isEn
          ? "Thank you! Your availability request has been sent successfully."
          : "¡Gracias! Tu solicitud de disponibilidad ha sido enviada con éxito."
      );
      setBookingDate("");
      setPhone("");
    } catch (err: any) {
      console.error(err);
      const rawMsg = err?.message || "";
      if (rawMsg.includes("Too many order attempts") || rawMsg.includes("Demasiados intentos")) {
        setErrorMessage(
          isEn
            ? "Too many order attempts. Please wait a moment before trying again."
            : "Demasiados intentos de reserva. Por favor, espere un momento antes de intentarlo de nuevo."
        );
      } else {
        setErrorMessage(
          rawMsg || (isEn ? "Failed to send request. Please try again." : "Error al enviar la solicitud. Intente nuevamente.")
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{tour.title} — Descubre Suiza</title>
        <meta name="description" content={tour.description?.substring(0, 160)} />
      </Helmet>

      <div className="min-h-screen bg-[#fafafa] flex flex-col antialiased selection:bg-red-100 selection:text-red-900">

        <main className="pt-28 max-w-7xl mx-auto px-6 pb-24 flex-grow w-full">
          {/* Top Title Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-light tracking-tight text-neutral-900 mb-3">
              {tour.title}
            </h1>
            <p className="text-neutral-500 text-sm font-light mb-4">
              {tour.short_description || (isEn ? "Your custom private experience in Switzerland." : "Tu experiencia privada a medida en Suiza.")}
            </p>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500">
              <div className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{tour.duration_days > 1 ? `${tour.duration_days} días` : `1 día (${tour.duration_hours || 8} horas)`}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{tour.category === "privado" ? (isEn ? "Custom Private Tour" : "Tour Privado Personalizado") : tour.title.split(":")[0]}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>Max. {tour.max_participants || 6} {isEn ? "people" : "personas"}</span>
              </div>
              <span className="bg-neutral-100 text-neutral-800 font-medium px-2.5 py-0.5 rounded-md text-[11px]">
                {tour.category === "grupal" ? (isEn ? "Group Tour" : "Tour Grupal") : (isEn ? "Private Tour" : "Tour Privado")}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Content Area */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Slider Image Showcase */}
              <div className="w-full h-[350px] md:h-[450px] relative overflow-hidden rounded-2xl bg-neutral-100 shadow-sm border border-neutral-100">
                <img 
                  src={images[activeImageIndex]} 
                  alt={tour.title} 
                  className="w-full h-full object-cover transition-all duration-300"
                />
                
                {images.length > 1 && (
                  <>
                    <button 
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow text-sm transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5 text-neutral-800" />
                    </button>
                    <button 
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow text-sm transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5 text-neutral-800" />
                    </button>
                  </>
                )}
                
                <span className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-[11px] px-3 py-1 rounded-md tracking-wider">
                  {activeImageIndex + 1} / {images.length}
                </span>
              </div>

              {/* Thumbnails grid */}
              {images.length > 1 && (
                <div className="grid grid-cols-3 gap-4">
                  {images.slice(0, 3).map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`aspect-[4/3] rounded-xl overflow-hidden cursor-pointer transition-all border-2 ${
                        activeImageIndex === idx ? "border-red-600 opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} className="w-full h-full object-cover" alt="" />
                    </button>
                  ))}
                </div>
              )}

              {/* Navigation Tabs */}
              <div className="border-b border-neutral-200 flex space-x-8 text-sm font-medium text-neutral-400">
                <button 
                  onClick={() => setActiveTab("desc")}
                  className={`pb-3 transition-colors border-b-2 ${
                    activeTab === "desc" ? "border-red-600 text-neutral-900" : "border-transparent hover:text-neutral-900"
                  }`}
                >
                  {isEn ? "Description" : "Descripción"}
                </button>
                <button 
                  onClick={() => setActiveTab("itinerary")}
                  className={`pb-3 transition-colors border-b-2 ${
                    activeTab === "itinerary" ? "border-red-600 text-neutral-900" : "border-transparent hover:text-neutral-900"
                  }`}
                >
                  {isEn ? "Itinerary" : "Itinerario"}
                </button>
                <button 
                  onClick={() => setActiveTab("included")}
                  className={`pb-3 transition-colors border-b-2 ${
                    activeTab === "included" ? "border-red-600 text-neutral-900" : "border-transparent hover:text-neutral-900"
                  }`}
                >
                  {isEn ? "Included / Not Included" : "Incluido / No incluido"}
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="space-y-6">
                
                {activeTab === "desc" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-normal text-neutral-900">
                      {isEn ? "About this tour" : "Sobre este tour"}
                    </h2>
                    <p className="text-neutral-600 text-sm font-light leading-relaxed whitespace-pre-line">
                      {tour.description}
                    </p>
                    
                    {tour.features && tour.features.length > 0 && (
                      <div className="pt-4 border-t border-neutral-100">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">
                          {isEn ? "Tour Features" : "Características del Tour"}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 text-sm text-neutral-700">
                          {tour.features.map((feat, i) => (
                            <div key={i} className="flex items-center space-x-2">
                              <span className="text-red-600 font-bold">✓</span>
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "itinerary" && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-normal text-neutral-900">
                      {isEn ? "Detailed Itinerary" : "Itinerario Detallado"}
                    </h2>
                    {tour.stops && tour.stops.length > 0 ? (
                      <div className="space-y-6 relative border-l border-neutral-200 pl-6 ml-3">
                        {tour.stops.map((stop, idx) => (
                          <div key={stop.id} className="relative space-y-2">
                            <span className="absolute -left-[31px] top-1 bg-red-600 text-white w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold">
                              {idx + 1}
                            </span>
                            <h3 className="text-sm font-bold text-neutral-900">{stop.title}</h3>
                            {stop.duration && <span className="text-[11px] text-neutral-400 block">{stop.duration}</span>}
                            <p className="text-neutral-600 text-xs font-light leading-relaxed">{stop.description}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-neutral-400 text-sm italic font-light">
                        {isEn ? "No detailed itinerary info available." : "No hay información detallada disponible para el itinerario."}
                      </p>
                    )}
                  </div>
                )}

                {activeTab === "included" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Included Services */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-800 flex items-center space-x-2">
                        <span className="text-emerald-600">✓</span>
                        <span>{isEn ? "Included" : "Incluido"}</span>
                      </h3>
                      {tour.includedServices && tour.includedServices.length > 0 ? (
                        <ul className="space-y-2 text-xs text-neutral-600 font-light">
                          {tour.includedServices.map((srv, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="text-emerald-600 font-bold">•</span>
                              <span>{srv}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-neutral-400 text-xs italic">{isEn ? "No items available" : "No disponible"}</p>
                      )}
                    </div>

                    {/* Not Included Services */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-red-800 flex items-center space-x-2">
                        <span className="text-red-500">✕</span>
                        <span>{isEn ? "Not Included" : "No Incluido"}</span>
                      </h3>
                      {tour.notIncludedServices && tour.notIncludedServices.length > 0 ? (
                        <ul className="space-y-2 text-xs text-neutral-600 font-light">
                          {tour.notIncludedServices.map((srv, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="text-red-500 font-bold">•</span>
                              <span>{srv}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-neutral-400 text-xs italic">{isEn ? "No items available" : "No disponible"}</p>
                      )}
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Right Booking Card Area */}
            <div className="lg:col-span-5 bg-white border border-neutral-200/60 shadow-sm rounded-2xl p-6 lg:sticky lg:top-24 space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-neutral-900">
                  {isEn ? "Book this tour" : "Reserva este tour"}
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  {isEn ? "Select an option:" : "Seleccione una opción:"}
                </p>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-5">
                
                {/* Radio Option 1: Group Tour */}
                {tour.tourPlans?.group && (
                  <label className="block cursor-pointer">
                    <input 
                      type="radio" 
                      name="tour_option" 
                      className="sr-only peer"
                      checked={tourOption === "group"}
                      onChange={() => setTourOption("group")}
                    />
                    <div className="p-4 bg-white border-2 border-neutral-100 peer-checked:border-red-600 peer-checked:bg-red-50/10 rounded-xl transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold text-neutral-900">
                            {isEn ? "Group Tour" : "Tour Grupal"}
                          </span>
                          {tour.tourPlans.group.allowDirectPayment && (
                            <span className="bg-emerald-100 text-emerald-800 text-[9px] font-medium px-2 py-0.5 rounded-full flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              <span>{isEn ? "Direct Book" : "Reserva Inmediata"}</span>
                            </span>
                          )}
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          tourOption === "group" ? "border-red-600" : "border-neutral-300"
                        }`}>
                          {tourOption === "group" && <div className="w-2 h-2 rounded-full bg-red-600"></div>}
                        </div>
                      </div>
                      {tour.tourPlans.group.features && tour.tourPlans.group.features.length > 0 ? (
                        <ul className="text-xs text-neutral-500 space-y-1 font-light">
                          {tour.tourPlans.group.features.map((feat, idx) => (
                            <li key={idx} className="text-neutral-700">✓ {feat}</li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="text-xs text-neutral-500 space-y-1 font-light">
                          <li className="text-neutral-700">✓ {isEn ? "Small group Max. 16 people" : "Grupo reducido Máx. 16 personas"}</li>
                          <li className="text-neutral-700">✓ {isEn ? "Spanish Guide" : "Guía de habla hispana"}</li>
                          <li className="text-red-600">✕ {isEn ? "Fixed itinerary" : "Itinerario fijo (sin personalización)"}</li>
                        </ul>
                      )}
                    </div>
                  </label>
                )}

                {/* Radio Option 2: Private Tour */}
                {tour.tourPlans?.private && (
                  <label className="block cursor-pointer">
                    <input 
                      type="radio" 
                      name="tour_option" 
                      className="sr-only peer"
                      checked={tourOption === "private"}
                      onChange={() => setTourOption("private")}
                    />
                    <div className="p-4 bg-white border-2 border-neutral-100 peer-checked:border-red-600 peer-checked:bg-red-50/10 rounded-xl transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold text-neutral-900">
                            {isEn ? "Private Tour" : "Tour Privado"}
                          </span>
                          {tour.tourPlans.private.allowDirectPayment && (
                            <span className="bg-emerald-100 text-emerald-800 text-[9px] font-medium px-2 py-0.5 rounded-full flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              <span>{isEn ? "Direct Book" : "Reserva Inmediata"}</span>
                            </span>
                          )}
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          tourOption === "private" ? "border-red-600" : "border-neutral-300"
                        }`}>
                          {tourOption === "private" && <div className="w-2 h-2 rounded-full bg-red-600"></div>}
                        </div>
                      </div>
                      {tour.tourPlans.private.features && tour.tourPlans.private.features.length > 0 ? (
                        <ul className="text-xs text-neutral-500 space-y-1 font-light">
                          {tour.tourPlans.private.features.map((feat, idx) => (
                            <li key={idx} className="text-neutral-700">✓ {feat}</li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="text-xs text-neutral-500 space-y-1 font-light">
                          <li className="text-neutral-700">✓ {isEn ? "Exclusive for your group" : "Exclusivo para tu grupo y acompañantes"}</li>
                          <li className="text-neutral-700">✓ {isEn ? "100% customizable itinerary" : "Personaliza el itinerario"}</li>
                          <li className="text-neutral-700">✓ {isEn ? "Pick your preferred language" : "Elige tu idioma preferido"}</li>
                        </ul>
                      )}
                    </div>
                  </label>
                )}

                {/* Radio Option 3: Photo Session */}
                {tour.tourPlans?.photoSession && (
                  <label className="block cursor-pointer">
                    <input 
                      type="radio" 
                      name="tour_option" 
                      className="sr-only peer"
                      checked={tourOption === "photoSession"}
                      onChange={() => setTourOption("photoSession")}
                    />
                    <div className="p-4 bg-white border-2 border-neutral-100 peer-checked:border-red-600 peer-checked:bg-red-50/10 rounded-xl transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold text-neutral-900">
                            {isEn ? "Photo Session Tour" : "Tour con Sesión Fotográfica"}
                          </span>
                          {tour.tourPlans.photoSession.allowDirectPayment && (
                            <span className="bg-emerald-100 text-emerald-800 text-[9px] font-medium px-2 py-0.5 rounded-full flex items-center space-x-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              <span>{isEn ? "Direct Book" : "Reserva Inmediata"}</span>
                            </span>
                          )}
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          tourOption === "photoSession" ? "border-red-600" : "border-neutral-300"
                        }`}>
                          {tourOption === "photoSession" && <div className="w-2 h-2 rounded-full bg-red-600"></div>}
                        </div>
                      </div>
                      {tour.tourPlans.photoSession.features && tour.tourPlans.photoSession.features.length > 0 ? (
                        <ul className="text-xs text-neutral-500 space-y-1 font-light">
                          {tour.tourPlans.photoSession.features.map((feat, idx) => (
                            <li key={idx} className="text-neutral-700">✓ {feat}</li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="text-xs text-neutral-500 space-y-1 font-light">
                          <li className="text-neutral-700">✓ {isEn ? "Professional photographer" : "Fotógrafo profesional"}</li>
                          <li className="text-neutral-700">✓ {isEn ? "High-res edited photos" : "Fotos editadas en alta resolución"}</li>
                        </ul>
                      )}
                    </div>
                  </label>
                )}

                {/* Guest counter selector */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {isEn ? "Guests" : "Personas"}
                  </label>
                  <div className="relative">
                    <div className="w-full px-4 py-3 border border-neutral-200 rounded-xl text-sm flex justify-between items-center bg-neutral-50/50">
                      <span className="text-neutral-800 font-medium">
                        {adults} {isEn ? "adults" : "adultos"} · {children} {isEn ? "children" : "niños"}
                      </span>
                      <button 
                        type="button" 
                        onClick={() => setShowGuestEdit(!showGuestEdit)}
                        className="text-xs font-bold text-red-600 hover:underline"
                      >
                        {showGuestEdit ? (isEn ? "Close" : "Cerrar") : (isEn ? "Edit" : "Editar")}
                      </button>
                    </div>

                    {showGuestEdit && (
                      <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white border border-neutral-200 rounded-xl shadow-xl z-20 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-semibold text-sm text-neutral-900 block">{isEn ? "Adults" : "Adultos"}</span>
                            <span className="text-neutral-400 text-[10px] block">{isEn ? "Age 12+" : "12+ años"}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <button 
                              type="button" 
                              onClick={() => setAdults(Math.max(1, adults - 1))}
                              className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 text-sm font-bold"
                            >
                              -
                            </button>
                            <span className="text-sm font-semibold text-neutral-800 w-4 text-center">{adults}</span>
                            <button 
                              type="button" 
                              onClick={() => setAdults(adults + 1)}
                              className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 text-sm font-bold"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-semibold text-sm text-neutral-900 block">{isEn ? "Children" : "Niños"}</span>
                            <span className="text-neutral-400 text-[10px] block">{isEn ? "Age 0-11" : "0-11 años"}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <button 
                              type="button" 
                              onClick={() => setChildren(Math.max(0, children - 1))}
                              className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 text-sm font-bold"
                            >
                              -
                            </button>
                            <span className="text-sm font-semibold text-neutral-800 w-4 text-center">{children}</span>
                            <button 
                              type="button" 
                              onClick={() => setChildren(children + 1)}
                              className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 text-sm font-bold"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Date Input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {isEn ? "Date" : "Fecha"}
                  </label>
                  <input 
                    type="date" 
                    min={minBookingDate}
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl text-sm text-neutral-700 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 bg-white"
                    required
                  />
                  <p className="text-[10px] text-red-600/90 font-medium">
                    * {isEn ? "Required field to request a quote" : "Campo requerido para solicitar presupuesto"}
                  </p>
                  <p className="text-[10px] text-neutral-400">
                    {isEn 
                      ? "This date is indicative and may be modified according to availability" 
                      : "Esta fecha es orientativa y podrá modificarse según disponibilidad"}
                  </p>
                </div>

                {/* Contact details */}
                <div className="space-y-3 pt-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {isEn ? "Contact details" : "Datos de contacto"}
                  </label>
                  <input 
                    type="text" 
                    placeholder={isEn ? "Full name" : "Nombre completo"} 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
                    required
                  />
                  <input 
                    type="email" 
                    placeholder={isEn ? "Email address" : "Correo electrónico"} 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
                    required
                  />
                  <input 
                    type="tel" 
                    placeholder={isEn ? "Phone number (optional)" : "Número de teléfono (opcional)"} 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
                  />
                </div>

                {priceDetails && (
                  <div className="p-4 bg-neutral-50 border border-neutral-100 rounded-xl space-y-2.5">
                    <div className="flex justify-between items-center text-[10px] uppercase font-semibold tracking-wider text-neutral-400">
                      <span>{isEn ? "Pricing details" : "Detalles del precio"}</span>
                      {priceDetails.pricingMode === 'manual' && (
                        <span>({isEn ? "Group rate" : "Tarifa de grupo"})</span>
                      )}
                    </div>

                    {priceDetails.pricingMode === 'per_person' ? (
                      <div className="space-y-1 text-xs text-neutral-600 font-light">
                        <div className="flex justify-between">
                          <span>{adults} x {isEn ? "Adults" : "Adultos"} · CHF {(priceDetails.adultPrice ?? 0).toFixed(2)} {isEn ? "each" : "c/u"}</span>
                          <span>CHF {((priceDetails.adultPrice ?? 0) * adults).toFixed(2)}</span>
                        </div>
                        {children > 0 && (
                          <div className="flex justify-between">
                            <span>{children} x {isEn ? "Children" : "Niños"} · CHF {(priceDetails.childPrice ?? 0).toFixed(2)} {isEn ? "each" : "c/u"}</span>
                            <span>CHF {((priceDetails.childPrice ?? 0) * children).toFixed(2)}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-xs text-neutral-600 font-light flex justify-between">
                        <span>{isEn ? "Group rate for" : "Tarifa de grupo para"} {adults + children} {isEn ? "guests" : "personas"}</span>
                        <span>CHF {priceDetails.total.toFixed(2)}</span>
                      </div>
                    )}
                    
                    <div className="border-t border-neutral-200/60 pt-2 flex justify-between items-center">
                      <span className="text-sm font-semibold text-neutral-800">{isEn ? "Total Price" : "Precio Total"}</span>
                      <span className="text-lg font-bold text-red-600">CHF {priceDetails.total.toFixed(2)}</span>
                    </div>
                  </div>
                )}

                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-100 text-red-800 text-xs rounded-xl flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {successMessage && (
                  <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-xl flex items-center space-x-2">
                    <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{successMessage}</span>
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 text-xs font-semibold tracking-widest uppercase text-white bg-neutral-950 hover:bg-red-600 rounded-xl transition-colors duration-300 shadow-md disabled:bg-neutral-400 flex items-center justify-center space-x-2"
                >
                  {isDirectPayment ? (
                    <CreditCard className="w-4 h-4" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                  <span>
                    {isSubmitting 
                      ? (isDirectPayment 
                          ? (isEn ? "Redirecting..." : "Redireccionando...") 
                          : (isEn ? "Sending..." : "Enviando..."))
                      : (isDirectPayment 
                          ? (isEn ? "Pay & Book" : "Pagar y Reservar") 
                          : (isEn ? "Request Availability" : "Solicitar disponibilidad"))}
                  </span>
                </button>
              </form>
            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default TourDetailPageV2;
