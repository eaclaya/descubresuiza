import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TourMap from '@/components/tours/TourMap';
import TourItinerary from '@/components/tours/TourItinerary';
import TourImages from '@/components/tours/TourImages';
import TourPricing from '@/components/tours/TourPricing';
import TourBookingForm from '@/components/tours/TourBookingForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, MapPin, Users, Star, ChevronUp, ChevronDown, Languages, CheckCircle2, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/hooks/useLanguage';
import { useTourDetail } from './hooks/useTourDetail';

const TourDetailPage: React.FC = () => {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const params = useParams();
  const slug = params.slug || '';

  const { tour, loading, error } = useTourDetail(slug);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [activeTab, setActiveTab] = useState('descripcion');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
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
      </div>
    );
  }

  // Error or not found state
  if (error || !tour) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="text-center py-10">
            <h1 className="text-3xl font-bold text-red-600">{t('tours.notFound')}</h1>
            <p className="mt-4 text-gray-600">{t('tours.tourNotExistsOrRemoved')}</p>
            <Link to="/tours">
              <Button className="mt-6">{t('tours.viewAllTours')}</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Format duration
  const dayText = tour.duration_days > 1 ? 'días' : 'día';
  const duration = `${tour.duration_days} ${dayText}${tour.duration_hours ? ` (${tour.duration_hours} horas)` : ''}`;

  // Extract location from title (fallback)
  const location = tour.title.split(':')[0].replace('Tour de ', '').trim();

  // Build canonical URL (no language prefix)
  const canonicalUrl = `https://descubresuiza.com/tours/${tour.slug}`;

  // Get images for gallery
  const images = tour.images?.map((img) => img.image_url) || [];
  const mainImage = tour.featured_image_url || images[0] || '/placeholder.svg';

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>
          {tour.title} | {currentLanguage.code === 'es' ? 'Descubre Suiza' : 'Discover Switzerland'}
        </title>
        <meta name="description" content={tour.description.substring(0, 160)} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="es" href={`https://descubresuiza.com/tours/${tour.slug}`} />
        <link rel="alternate" hrefLang="en" href={`https://descubresuiza.com/en/tours/${tour.slug}`} />
      </Helmet>

      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-[10px]">
          {/* Tour Header */}
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">{tour.title}</h1>
            {tour.short_description && <p className="mt-2 text-xl text-gray-600">{tour.short_description}</p>}

            {/* Tour Meta Information */}
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <div className="flex items-center text-gray-600">
                <Clock className="w-5 h-5 mr-1" />
                <span>{duration}</span>
              </div>

              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-1" />
                <span>{location}</span>
              </div>

              <div className="flex items-center text-gray-600">
                <Users className="w-5 h-5 mr-1" />
                <span>
                  {t('tours.maxPeople', {
                    count: tour.max_participants
                  })}
                </span>
              </div>

              {tour.languages && tour.languages.length > 0 && (
                <div className="flex items-center text-gray-600">
                  <Languages className="w-5 h-5 mr-1" />
                  <span>{tour.languages.join(', ')}</span>
                </div>
              )}

              {tour.category && (
                <Badge variant={tour.category === 'grupal' ? 'default' : 'secondary'}>
                  {tour.category === 'grupal' ? t('tours.groupTour') : t('tours.privateTour')}
                </Badge>
              )}
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Tour Details */}
            <div className="lg:col-span-2">
              {/* Tour Images */}
              {images.length > 0 && <TourImages images={images} title={tour.title} />}

              {/* Tour Tabs */}
              <Tabs defaultValue="descripcion" value={activeTab} onValueChange={setActiveTab} className="mb-8">
                <TabsList className="w-full grid grid-cols-3 mb-4 my-[15px]">
                  <TabsTrigger value="descripcion">{t('tours.tabs.description')}</TabsTrigger>
                  <TabsTrigger value="itinerario">{t('tours.tabs.itinerary')}</TabsTrigger>
                  <TabsTrigger value="incluido">{t('tours.tabs.included')}</TabsTrigger>
                </TabsList>

                {/* Description Tab */}
                <TabsContent value="descripcion" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('tours.aboutThisTour')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <div className={`prose max-w-none ${!showFullDescription ? 'line-clamp-5' : ''}`}>
                          <p>{tour.description}</p>
                        </div>
                        {tour.description.length > 300 && (
                          <button
                            onClick={() => setShowFullDescription(!showFullDescription)}
                            className="flex items-center mt-2 text-red-600 hover:text-red-800 font-medium"
                          >
                            {showFullDescription ? (
                              <>
                                {t('tours.showLess')} <ChevronUp className="ml-1 w-4 h-4" />
                              </>
                            ) : (
                              <>
                                {t('tours.showMore')} <ChevronDown className="ml-1 w-4 h-4" />
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {/* Tour Features */}
                      {tour.features && tour.features.length > 0 && (
                        <div className="mt-6">
                          <h3 className="font-semibold text-lg mb-3">{t('tours.tourFeatures')}</h3>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {tour.features.map((feature, index) => (
                              <li key={index} className="flex items-start">
                                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Activities */}
                  {tour.activities && tour.activities.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle>{t('tours.activities')}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {tour.activities.map((activity, index) => (
                            <Badge key={index} variant="secondary" className="text-sm py-1.5">
                              {activity}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* FAQ */}
                  {tour.faq && tour.faq.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle>{t('tours.faq')}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {tour.faq.map((faq, index) => (
                            <Collapsible key={index} className="border-b pb-2 last:border-b-0">
                              <CollapsibleTrigger className="flex justify-between items-center w-full py-2 text-left font-medium hover:text-red-600">
                                {faq.question}
                                <ChevronDown className="w-5 h-5" />
                              </CollapsibleTrigger>
                              <CollapsibleContent className="pt-2 pb-4 text-gray-600">{faq.answer}</CollapsibleContent>
                            </Collapsible>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                {/* Itinerary Tab */}
                <TabsContent value="itinerario" id="itinerario">
                  <Card>
                    <CardHeader>
                      <CardTitle>{t('tours.detailedItinerary')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {tour.stops && tour.stops.length > 0 ? (
                        <TourItinerary stops={tour.stops} />
                      ) : (
                        <p className="text-gray-600 italic">{t('tours.noItineraryInfo')}</p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Included Tab */}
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
                          {tour.includedServices && tour.includedServices.length > 0 ? (
                            <ul className="space-y-2">
                              {tour.includedServices.map((service, index) => (
                                <li key={index} className="flex items-start">
                                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                  <span>{service}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-gray-500 italic">{t('tours.noInfoAvailable')}</p>
                          )}
                        </div>

                        <div>
                          <h3 className="font-semibold text-lg mb-3 flex items-center text-gray-500">
                            <ChevronDown className="w-5 h-5 mr-2" />
                            {t('tours.notIncluded')}
                          </h3>
                          {tour.notIncludedServices && tour.notIncludedServices.length > 0 ? (
                            <ul className="space-y-2">
                              {tour.notIncludedServices.map((service, index) => (
                                <li key={index} className="flex items-start text-gray-600">
                                  <span className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5">-</span>
                                  <span>{service}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-gray-500 italic">{t('tours.noInfoAvailable')}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Column - Booking Form */}
            <div className="lg:col-span-1">
              <Card className="lg:sticky lg:top-6">
                <CardHeader className="pb-3">
                  <CardTitle>{t('tours.bookThisTour')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {tour.tourPlans && <TourPricing tourPlans={tour.tourPlans} tourSlug={tour.slug} tourTitle={tour.title} tourImage={mainImage} />}

                  <TourBookingForm
                    tourId={tour.id}
                    tourSlug={tour.slug}
                    tourTitle={tour.title}
                    tourImage={mainImage}
                    maxParticipants={tour.max_participants}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TourDetailPage;
