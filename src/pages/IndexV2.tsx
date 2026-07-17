import React from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import HeroSectionV2 from "@/components/home/HeroSectionV2";
import Footer from "@/components/Footer";
import { useTourData } from "./tours/hooks/useToursData";
import { Star, MapPin, Clock, Users } from "lucide-react";
import { motion } from "framer-motion";

const IndexV2: React.FC = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const { tours, loading } = useTourData();

  const isEn = currentLang === "en";

  // Helper: Traducción con fallback
  const tWithFallback = (key: string, fallback?: string) => {
    const translation = t(key, { defaultValue: fallback || '' });
    return translation && translation !== key ? translation : fallback || '';
  };

  // Localized texts
  const curatedJourneys = isEn ? "CURATED JOURNEYS" : "VIAJES SELECCIONADOS";
  const popularPackages = isEn ? "Popular Swiss Packages" : "Paquetes Suizos Populares";
  const viewAllExperiences = isEn ? "VIEW ALL EXPERIENCES →" : "VER TODOS LOS TOURS →";
  
  const reviewsTitle = isEn ? "Loved by Travelers" : "Valorado por Viajeros";
  const reviewsSubtitle = isEn 
    ? "Read reviews from our guests who explored Switzerland with us."
    : "Lee las opiniones de nuestros clientes que exploraron Suiza con nosotros.";

  // Static clean reviews
  const reviews = [
    {
      id: 1,
      author: "Maria & Family",
      country: "Mexico",
      rating: 5,
      text: isEn 
        ? "The custom tour was perfect! Our guide took us to the most beautiful waterfalls in Lauterbrunnen and was incredibly friendly."
        : "¡El tour personalizado fue perfecto! Nuestro guía nos llevó a las cascadas más hermosas de Lauterbrunnen y fue increíblemente amable."
    },
    {
      id: 2,
      author: "David L.",
      country: "USA",
      rating: 5,
      text: isEn
        ? "Excellent service. The private vehicle was premium and clean. Highly recommend the 3-day Swiss Alp package."
        : "Excelente servicio. El vehículo privado era premium y limpio. Recomiendo encarecidamente el paquete alpino de 3 días."
    },
    {
      id: 3,
      author: "Sofia G.",
      country: "Spain",
      rating: 5,
      text: isEn
        ? "An unforgettable experience in Appenzell. Tasting the authentic Swiss cheese and visiting the chocolate factory was a dream."
        : "Una experiencia inolvidable en Appenzell. Degustar el queso suizo auténtico y visitar la fábrica de chocolate fue un sueño."
    }
  ];

  return (
    <>
      <Helmet>
        <title>
          {isEn 
            ? "ALPINO — Clean Swiss Custom Tours & Packages" 
            : "ALPINO — Tours Privados y Paquetes de Viajes en Suiza"}
        </title>
        <meta 
          name="description" 
          content={isEn 
            ? "Discover Switzerland with our customized private tours and boutique alpine packages." 
            : "Descubre Suiza con nuestros tours privados personalizados y paquetes alpinos boutique."} 
        />
      </Helmet>

      <div className="min-h-screen bg-[#fafafa] flex flex-col antialiased selection:bg-red-100 selection:text-red-900">
        <Header />
        <main className="flex-grow">
          {/* Hero Section */}
          <HeroSectionV2 />

          {/* Popular Swiss Packages Section */}
          <section className="max-w-7xl mx-auto px-6 py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-red-600 uppercase block mb-1">
                  {curatedJourneys}
                </span>
                <h2 className="text-3xl font-light tracking-tight text-neutral-900">
                  {popularPackages}
                </h2>
              </div>
              <Link 
                to="/tours" 
                className="text-xs font-semibold tracking-wider text-neutral-600 hover:text-red-600 transition-colors uppercase mt-4 md:mt-0 flex items-center"
              >
                {viewAllExperiences}
              </Link>
            </div>

            {loading ? (
              <div className="space-y-16">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center animate-pulse">
                    <div className="lg:col-span-7 aspect-[16/10] rounded-[32px] bg-neutral-200"></div>
                    <div className="lg:col-span-5 space-y-4">
                      <div className="h-4 bg-neutral-200 rounded w-1/4"></div>
                      <div className="h-8 bg-neutral-200 rounded w-3/4"></div>
                      <div className="h-4 bg-neutral-200 rounded w-full"></div>
                      <div className="h-4 bg-neutral-200 rounded w-5/6"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-16">
                {tours.slice(0, 4).map((tour, idx) => {
                  // Calculate dynamic save badge if discount exists
                  const discount = tour.regularPrice ? tour.regularPrice - tour.price : 0;
                  const saveBadge = discount > 0 
                    ? (isEn ? `SAVE CHF ${discount}` : `AHORRA CHF ${discount}`)
                    : null;
                  
                  // Use "BEST SELLER" for top-rated tours as fallback badge
                  const badgeText = saveBadge || (tour.rating >= 4.9 ? (isEn ? "BEST SELLER" : "MÁS VENDIDO") : null);

                  const isEven = idx % 2 === 0;

                  return (
                    <motion.div
                      key={tour.id}
                      initial={{ opacity: 0, y: 60 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="py-12 border-b border-neutral-100 last:border-0"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Image Block */}
                        <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                          <Link 
                            to={`/v2/tours/${tour.id}`} 
                            className="group block relative overflow-hidden rounded-[32px] border border-neutral-100 shadow-sm aspect-[16/10]"
                          >
                            <img 
                              src={tour.image_url} 
                              alt={tour.title} 
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            
                            {/* Dynamic Badge */}
                            {badgeText && (
                              <span className={`absolute top-6 left-6 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-md shadow-sm ${
                                saveBadge ? "bg-red-600 text-white" : "bg-neutral-900 text-white"
                              }`}>
                                {badgeText}
                              </span>
                            )}
                          </Link>
                        </div>

                        {/* Details Block */}
                        <div className={`lg:col-span-5 space-y-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                          {/* Title */}
                          <h3 className="text-3xl font-bold text-neutral-900 tracking-tight leading-tight">
                            {tWithFallback(`tours.${tour.id}`, tour.title)}
                          </h3>

                          {/* Meta properties with icons */}
                          <div className="space-y-2.5 pt-2 text-neutral-600 text-sm font-light">
                            {tour.location && (
                              <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-2 text-red-500 flex-shrink-0" />
                                <span>{tWithFallback(`tours.${tour.id}.location`, tour.location)}</span>
                              </div>
                            )}
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-2 text-red-500 flex-shrink-0" />
                              <span>{tWithFallback(`tours.${tour.id}.duration`, tour.duration)}</span>
                            </div>
                            {tour.max_people && (
                              <div className="flex items-center">
                                <Users className="h-4 w-4 mr-2 text-red-500 flex-shrink-0" />
                                <span>{t('tours.maxPeople', { count: tour.max_people, defaultValue: `Máx. ${tour.max_people} personas` })}</span>
                              </div>
                            )}
                          </div>

                          {/* Price / Budget */}
                          <div className="pt-3 border-t border-neutral-100">
                            <span className="text-emerald-600 font-bold text-lg">
                              {tour.id === 'personalizado' 
                                ? t('tours.customBudget', 'Presupuesto a medida') 
                                : `${isEn ? "From" : "Desde"} $${tour.price}`}
                            </span>
                          </div>

                          {/* Green Checkmarks Features */}
                          {tour.features && tour.features.length > 0 && (
                            <div className="space-y-2 pt-2">
                              {tour.features.slice(0, 4).map((feature, idx) => (
                                <div key={idx} className="flex items-start text-neutral-700 text-sm font-light leading-relaxed">
                                  <span className="text-emerald-500 mr-2 font-bold font-sans">✓</span>
                                  <span>{tWithFallback(`tours.${tour.id}.features.${idx}`, feature)}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="pt-4">
                            <Link 
                              to={`/v2/tours/${tour.id}`} 
                              className="inline-flex items-center text-xs font-semibold tracking-widest uppercase text-neutral-900 hover:text-red-600 border-b-2 border-neutral-950 hover:border-red-600 pb-1 transition-all group"
                            >
                              {isEn ? "EXPLORE TOUR" : "EXPLORAR TOUR"}
                              <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Testimoniales Section */}
          <section className="bg-white border-t border-neutral-100 py-16">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-light tracking-tight text-neutral-900">
                  {reviewsTitle}
                </h2>
                <p className="text-neutral-500 text-xs md:text-sm font-light mt-2">
                  {reviewsSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {reviews.map((rev) => (
                  <div 
                    key={rev.id} 
                    className="p-6 bg-[#fafafa] rounded-2xl border border-neutral-200/40 space-y-4"
                  >
                    <div className="flex items-center space-x-1 text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-neutral-600 text-xs md:text-sm font-light leading-relaxed italic">
                      "{rev.text}"
                    </p>
                    <div className="pt-2 border-t border-neutral-100 flex justify-between items-center text-xs">
                      <span className="font-semibold text-neutral-800">{rev.author}</span>
                      <span className="text-neutral-400">{rev.country}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default IndexV2;
