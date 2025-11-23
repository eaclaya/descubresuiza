
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { MapPin, Car, Calendar, CheckCircle, LucideIcon, Clock, Users, Building, CreditCard, Shield } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

type VehicleType = {
  id: string;
  name: string;
  passengers: number;
  image: string;
  price: number;
  features: string[];
};

const TransladosPage = () => {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  const vehicleTypes: VehicleType[] = [
    {
      id: "sedan",
      name: "Mercedes-Benz E-Class",
      passengers: 3,
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png",
      price: 120,
      features: [t('transfers.vehicles.sedan.feature1'), t('transfers.vehicles.sedan.feature2'), t('transfers.vehicles.sedan.feature3'), t('transfers.vehicles.sedan.feature4')]
    },
    {
      id: "van",
      name: "Mercedes-Benz Vito",
      passengers: 7,
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/47f89595-5460-482c-9ec1-41536299928b.png",
      price: 220,
      features: [t('transfers.vehicles.van.feature1'), t('transfers.vehicles.van.feature2'), t('transfers.vehicles.van.feature3'), t('transfers.vehicles.van.feature4'), t('transfers.vehicles.van.feature5')]
    }
  ];

  const features = [
    {
      icon: Clock,
      title: t('transfers.features.punctuality.title'),
      description: t('transfers.features.punctuality.description')
    },
    {
      icon: Users,
      title: t('transfers.features.professional.title'),
      description: t('transfers.features.professional.description')
    },
    {
      icon: Building,
      title: t('transfers.features.doorToDoor.title'),
      description: t('transfers.features.doorToDoor.description')
    },
    {
      icon: CreditCard,
      title: t('transfers.features.pricing.title'),
      description: t('transfers.features.pricing.description')
    },
    {
      icon: Shield,
      title: t('transfers.features.safety.title'),
      description: t('transfers.features.safety.description')
    }
  ];

  const destinations = [
    {
      from: t('transfers.destinations.zurichAirport'),
      to: t('transfers.destinations.zurichCity'),
      price: 120
    },
    {
      from: t('transfers.destinations.zurichAirport'),
      to: t('transfers.destinations.lucerne'),
      price: 290
    },
    {
      from: t('transfers.destinations.zurichAirport'),
      to: t('transfers.destinations.interlaken'),
      price: 480
    },
    {
      from: t('transfers.destinations.zurich'),
      to: t('transfers.destinations.lucerne'),
      price: 280
    },
    {
      from: t('transfers.destinations.zurich'),
      to: t('transfers.destinations.bern'),
      price: 390
    },
    {
      from: t('transfers.destinations.zurich'),
      to: t('transfers.destinations.interlaken'),
      price: 450
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>{t('transfers.meta.title')}</title>
        <meta name="description" content={t('transfers.meta.description')} />
        <meta name="keywords" content={t('transfers.meta.keywords')} />
        <link rel="canonical" href={`https://descubresuiza.com${currentLanguage.code === 'es' ? '' : `/${currentLanguage.code}`}/servicios/traslados`} />
      </Helmet>
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>

      <main className="flex-grow pt-24 md:pt-32 py-0">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-red-700 to-red-900 py-16 md:py-24 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4">
                {t('transfers.hero.badge')}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('transfers.hero.title')}</h1>
              <p className="text-lg md:text-xl mb-8 text-white/90">
                {t('transfers.hero.description')}
              </p>
              <div className="flex justify-center">
                <Button asChild className="bg-white text-red-700 hover:bg-red-50 mr-4">
                  <Link to="#reservar">{t('transfers.hero.bookNow')}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section id="reservar" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6 }} 
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                {t('transfers.booking.badge')}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t('transfers.booking.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('transfers.booking.description')}
              </p>
            </motion.div>
            
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="fromLocation">{t('transfers.form.origin')}</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="fromLocation" 
                      className="pl-10" 
                      placeholder={t('transfers.form.originPlaceholder')} 
                      value={fromLocation} 
                      onChange={e => setFromLocation(e.target.value)} 
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="toLocation">{t('transfers.form.destination')}</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="toLocation" 
                      className="pl-10" 
                      placeholder={t('transfers.form.destinationPlaceholder')} 
                      value={toLocation} 
                      onChange={e => setToLocation(e.target.value)} 
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="date">{t('transfers.form.dateTime')}</Label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="date" 
                      className="pl-10" 
                      type="datetime-local" 
                      value={date} 
                      onChange={e => setDate(e.target.value)} 
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="passengers">{t('transfers.form.passengers')}</Label>
                  <div className="relative mt-1">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="passengers" 
                      className="pl-10" 
                      type="number" 
                      min="1" 
                      max="7" 
                      value={passengers} 
                      onChange={e => setPassengers(e.target.value)} 
                    />
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  <Car className="mr-2 h-4 w-4" />
                  {t('transfers.form.requestQuote')}
                </Button>
                <p className="text-sm text-center text-gray-500 mt-3">
                  {t('transfers.form.responseTime')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vehicles Section */}
        <section id="vehiculos" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6 }} 
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                {t('transfers.vehicles.badge')}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t('transfers.vehicles.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('transfers.vehicles.description')}
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {vehicleTypes.map(vehicle => (
                <motion.div 
                  key={vehicle.id}
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.6 }} 
                  className="bg-white rounded-xl overflow-hidden shadow-md"
                >
                  <div className="aspect-video w-full overflow-hidden">
                    <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-10">
              <Button asChild variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                <Link to="/flota">{t('transfers.vehicles.viewFleet')}</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="info" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6 }} 
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                {t('transfers.whyChoose.badge')}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t('transfers.whyChoose.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('transfers.whyChoose.description')}
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.6, delay: index * 0.1 }} 
                    className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="bg-red-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6 }} 
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                {t('transfers.faq.badge')}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t('transfers.faq.title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('transfers.faq.description')}
              </p>
            </motion.div>
            
            <div className="max-w-3xl mx-auto space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t('transfers.faq.airportPickup.question')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    {t('transfers.faq.airportPickup.answer')}
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>{t('transfers.faq.flightDelay.question')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    {t('transfers.faq.flightDelay.answer')}
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>{t('transfers.faq.languages.question')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    {t('transfers.faq.languages.answer')}
                  </p>
                </CardContent>
              </Card>
              
              <div className="text-center pt-6">
                <Button asChild className="bg-red-600 hover:bg-red-700">
                  <Link to="/faq">{t('transfers.faq.seeMore')}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-red-700 to-red-900 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('transfers.cta.title')}</h2>
              <p className="text-lg mb-8 text-white/90">
                {t('transfers.cta.description')}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild className="bg-white text-red-700 hover:bg-red-50">
                  <Link to="#reservar">{t('transfers.cta.bookTransfer')}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default TransladosPage;
