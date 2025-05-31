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
type VehicleType = {
  id: string;
  name: string;
  passengers: number;
  image: string;
  price: number;
  features: string[];
};
const TransladosPage = () => {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const vehicleTypes: VehicleType[] = [{
    id: "sedan",
    name: "Mercedes-Benz E-Class",
    passengers: 3,
    image: "/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png",
    price: 120,
    features: ["Free WiFi", "Bottled water", "Spacious trunk", "Professional driver"]
  }, {
    id: "van",
    name: "Mercedes-Benz Vito",
    passengers: 7,
    image: "/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png",
    price: 220,
    features: ["Free WiFi", "Bottled water", "Luggage space", "Reclining seats", "Professional driver"]
  }];
  const features = [{
    icon: Clock,
    title: "Punctuality Guaranteed",
    description: "Our drivers are rigorously punctual. In case of flight delays, we monitor your arrival and adjust the schedule at no additional cost."
  }, {
    icon: Users,
    title: "Professional Drivers",
    description: "We have multilingual tour guides who speak English, Spanish, French, Italian, and Arabic."
  }, {
    icon: Building,
    title: "Door-to-Door Service",
    description: "We pick you up wherever you need and take you directly to your destination, with no intermediate stops or waiting."
  }, {
    icon: CreditCard,
    title: "Transparent Pricing",
    description: "Our fares are all-inclusive, no surprises or hidden fees. The price you see is the final price."
  }, {
    icon: Shield,
    title: "Guaranteed Safety",
    description: "High-end vehicles with the highest safety standards and regular maintenance."
  }];
  const destinations = [{
    from: "Zurich Airport",
    to: "Zurich City Center",
    price: 120
  }, {
    from: "Zurich Airport",
    to: "Lucerne",
    price: 290
  }, {
    from: "Zurich Airport",
    to: "Interlaken",
    price: 480
  }, {
    from: "Zurich",
    to: "Lucerne",
    price: 280
  }, {
    from: "Zurich",
    to: "Bern",
    price: 390
  }, {
    from: "Zurich",
    to: "Interlaken",
    price: 450
  }];
  return <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>Private Transfer Service in Switzerland | Premium Transport | Discover Switzerland</title>
        <meta name="description" content="Exclusive transfer services in Switzerland ✓ Airport-hotel ✓ City-to-city ✓ Bilingual professional drivers ✓ Mercedes-Benz luxury vehicles ✓ Fixed price with no surprises" />
        <meta name="keywords" content="switzerland transfers, zurich airport transfer, private transport switzerland, switzerland airport taxi, vip transfer switzerland" />
        <link rel="canonical" href="https://descubresuiza.com/en/services/transfers" />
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
                PREMIUM TRANSPORT
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Private Transfer Service in Switzerland</h1>
              <p className="text-lg md:text-xl mb-8 text-white/90">
                The most comfortable and elegant way to get around Switzerland. Luxury vehicles with professional drivers who know every corner of the country.
              </p>
              <div className="flex justify-center">
                <Button asChild className="bg-white text-red-700 hover:bg-red-50 mr-4">
                  <Link to="#reservar">Book Now</Link>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                  
                </Button>
              </div>
            </div>
          </div>
        </section>
        {/* Booking Section */}
        <section id="reservar" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Book in Minutes
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Plan Your Transfer
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Complete the form below to receive a personalized quote for your transfer in Switzerland. 
                We confirm all requests within 24 hours.
              </p>
            </motion.div>
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="fromLocation">Origin</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input id="fromLocation" className="pl-10" placeholder="Zurich Airport, hotel, etc." value={fromLocation} onChange={e => setFromLocation(e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="toLocation">Destination</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input id="toLocation" className="pl-10" placeholder="Hotel name, address, etc." value={toLocation} onChange={e => setToLocation(e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="date">Date and Time</Label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input id="date" className="pl-10" type="datetime-local" value={date} onChange={e => setDate(e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="passengers">Passengers</Label>
                  <div className="relative mt-1">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input id="passengers" className="pl-10" type="number" min="1" max="7" value={passengers} onChange={e => setPassengers(e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  <Car className="mr-2 h-4 w-4" />
                  Request Quote
                </Button>
                <p className="text-sm text-center text-gray-500 mt-3">
                  We will send you a quote within 24 hours
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Vehicles Section */}
        <section id="vehiculos" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Premium Fleet
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Our Transfer Vehicles
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Travel in style and comfort in our modern Mercedes-Benz fleet, equipped with every amenity for your transfer in Switzerland.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {vehicleTypes.map(vehicle => <motion.div key={vehicle.id} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6
            }} className="bg-white rounded-xl overflow-hidden shadow-md">
                  <div className="aspect-video w-full overflow-hidden">
                    <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
                  </div>
                  
                </motion.div>)}
            </div>
            <div className="text-center mt-10">
              <Button asChild variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                <Link to="/flota">See Our Full Fleet</Link>
              </Button>
            </div>
          </div>
        </section>
        {/* Features Section */}
        <section id="info" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Advantages of Our Transfer Service
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                We offer a first-class service with attention to detail, so your transfer experience is as special as the rest of your trip.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
              const Icon = feature.icon;
              return <motion.div key={index} initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.6,
                delay: index * 0.1
              }} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="bg-red-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </motion.div>;
            })}
            </div>
          </div>
        </section>
        
        
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Frequently Asked Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Everything You Need to Know
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                We answer your questions about our transfer service in Switzerland
              </p>
            </motion.div>
            <div className="max-w-3xl mx-auto space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>How does the airport pick-up service work?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Our driver will wait for you in the arrivals area with a sign bearing your name. 
                    We monitor your flight status to adjust the schedule at no additional cost in the event of delays. 
                    The driver will assist you with luggage and escort you to your vehicle.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>What if my flight is delayed?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Don't worry, we monitor all flight statuses. Our driver will adjust the schedule according 
                    to your new arrival time at no additional cost. Waiting time is included in the price.
                  </p>
                </CardContent>
              </Card>
              
              
              
              <Card>
                <CardHeader>
                  <CardTitle>Do drivers speak English?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    We have multilingual tour guides who speak English, Spanish, French, Italian, and Arabic.
                  </p>
                </CardContent>
              </Card>
              <div className="text-center pt-6">
                <Button asChild className="bg-red-600 hover:bg-red-700">
                  <Link to="/faq">See More Frequently Asked Questions</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-red-700 to-red-900 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to travel in comfort and style?</h2>
              <p className="text-lg mb-8 text-white/90">
                Book your private transfer now and enjoy exclusive and personalized service during your stay in Switzerland. Travel worry-free.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild className="bg-white text-red-700 hover:bg-red-50">
                  <Link to="#reservar">Book Transfer</Link>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                  
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default TransladosPage;
