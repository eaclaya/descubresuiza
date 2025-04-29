
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Camera, MapPin, Car, Users, Globe, Coffee } from "lucide-react";
import { motion } from "framer-motion";

const Services_EN = () => {
  const services = [
    {
      icon: <MapPin className="w-10 h-10 text-red-500" />,
      title: "Private Tours",
      description: "Customized experiences for individuals and groups. Visit the most emblematic places in Switzerland with our expert guides.",
      link: "/en/tours"
    },
    {
      icon: <Car className="w-10 h-10 text-red-500" />,
      title: "Private Transfers",
      description: "Comfortable and punctual transportation services between airports, hotels, and tourist attractions throughout Switzerland.",
      link: "/en/servicios/traslados"
    },
    {
      icon: <Users className="w-10 h-10 text-red-500" />,
      title: "Professional Guides",
      description: "Certified multilingual guides with extensive knowledge of Swiss history, culture, and geography.",
      link: "/en/servicios/guias"
    },
    {
      icon: <Globe className="w-10 h-10 text-red-500" />,
      title: "Corporate Events",
      description: "Organization of business activities, incentive trips, and special events for companies.",
      link: "/en/servicios/eventos"
    },
    {
      icon: <Camera className="w-10 h-10 text-red-500" />,
      title: "Photography Services",
      description: "Professional photography sessions to immortalize your experience in Switzerland's most picturesque landscapes.",
      link: "/en/servicios/fotografias"
    },
    {
      icon: <Coffee className="w-10 h-10 text-red-500" />,
      title: "Gastronomy Experiences",
      description: "Culinary tours, chocolate and cheese tastings, and reservations at the best restaurants in the country.",
      link: "/en/servicios/gastronomia"
    }
  ];

  const features = [
    "Personalized attention in your language",
    "Flexible schedules adapted to your needs",
    "Professional and certified guides",
    "Luxury transportation fleet",
    "Complete trip planning service",
    "Special care for families with children"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Services & Tours in Switzerland | Premium Guides & Experiences | Discover Switzerland</title>
        <meta 
          name="description" 
          content="Premium private tours and services in Switzerland ✓ Zurich, Alps, Appenzell ✓ Photo sessions ✓ Transfers ✓ Custom experiences ✓ Expert local guides" 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/servicios" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Header Section */}
        <section className="py-16 bg-gradient-to-b from-red-700 to-red-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block px-3 py-1 bg-white/20 text-white text-sm font-semibold rounded-full mb-4">
              Premium Experiences
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Services in Switzerland
            </h1>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              From private tours to specialized services, we create unforgettable experiences throughout Switzerland.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                asChild
                className="bg-white text-red-700 hover:bg-gray-100"
              >
                <Link to="/en/contacto">Contact Us</Link>
              </Button>
              <Button 
                asChild
                variant="outline" 
                className="border-white text-white hover:bg-white/20"
              >
                <Link to="/en/tours">Explore Tours</Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* Services Grid */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                What We Offer
              </span>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Our Premium Services
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover the wide range of services we offer to make your experience in Switzerland unique and unforgettable.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="bg-red-50 rounded-full p-4 inline-flex mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Button asChild variant="link" className="p-0 text-red-600 hover:text-red-800">
                    <Link to={service.link}>
                      Learn more
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                  Why Choose Us
                </span>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  What makes our services special?
                </h2>
                <p className="text-gray-600 mb-8">
                  At Discover Switzerland, we stand out for our attention to detail, personalized service, and deep knowledge of the country. Our goal is to exceed your expectations and create unforgettable memories.
                </p>
                
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center"
                    >
                      <div className="bg-red-100 rounded-full p-1 mr-3">
                        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <img 
                  src="/lovable-uploads/b78ed0b9-6570-4415-bd64-8395c90333b9.png" 
                  alt="Premium services in Switzerland" 
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute -bottom-5 -right-5 bg-white p-4 rounded-lg shadow-lg max-w-[200px]">
                  <div className="flex items-center mb-2">
                    <div className="flex">
                      <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                      </svg>
                      <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                      </svg>
                      <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                      </svg>
                      <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                      </svg>
                      <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                      </svg>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 italic">
                    "The best tour experience we've ever had. Completely personalized and professional."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to experience Switzerland like never before?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Contact us today to start planning your personalized experience in Switzerland. Our team is ready to assist you in creating the perfect itinerary.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                asChild
                className="bg-white text-red-700 hover:bg-gray-100"
                size="lg"
              >
                <Link to="/en/contacto">Contact Us</Link>
              </Button>
              <Button 
                asChild
                variant="outline" 
                className="border-white text-white hover:bg-white/20"
                size="lg"
              >
                <Link to="/en/tours">View Tours</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Services_EN;
