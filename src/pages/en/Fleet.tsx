
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, CheckCircle2, Award } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTranslation } from "@/context/LanguageContext";

const Fleet = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useTranslation();
  const vehicleImages = ["/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png", "/lovable-uploads/47f89595-5460-482c-9ec1-41536299928b.png"];
  
  const nextSlide = () => {
    setCurrentSlide(prev => prev === vehicleImages.length - 1 ? 0 : prev + 1);
  };
  
  const prevSlide = () => {
    setCurrentSlide(prev => prev === 0 ? vehicleImages.length - 1 : prev - 1);
  };
  
  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Our Fleet | Discover Switzerland</title>
        <meta name="description" content="Discover our modern fleet of Mercedes-Benz vehicles equipped with all the comforts for your journey through Switzerland." />
        <link rel="canonical" href="https://descubresuiza.com/en/fleet" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/flota" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/fleet" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/flota" />
      </Helmet>
      
      <Header />
      
      <main className="pt-10 py-0">
        {/* Main banner */}
        <section className="bg-gradient-to-r from-red-700 to-red-900 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.fleet.title}</h1>
              <p className="text-xl md:text-2xl">{t.fleet.subtitle}</p>
            </div>
          </div>
        </section>

        {/* Main fleet section */}
        <section className="py-20 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6 }} 
              className="text-center mb-12"
            >
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Travel with Style and Comfort
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t.fleet.title}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t.fleet.description}
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
              <div className="relative overflow-hidden rounded-xl shadow-lg h-[400px]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
                
                <div className="relative w-full h-full">
                  {vehicleImages.map((img, index) => (
                    <motion.div 
                      key={index} 
                      initial={{ opacity: 0 }} 
                      animate={{ 
                        opacity: currentSlide === index ? 1 : 0,
                        scale: currentSlide === index ? 1 : 1.1
                      }} 
                      transition={{ duration: 0.7 }} 
                      className="absolute inset-0" 
                      style={{ display: currentSlide === index ? 'block' : 'none' }}
                    >
                      <img src={img} alt={`Mercedes-Benz Vehicle ${index + 1}`} className="w-full h-full object-cover" />
                    </motion.div>
                  ))}
                </div>
                
                <button 
                  onClick={prevSlide} 
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition-all duration-300" 
                  aria-label="Previous vehicle"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                
                <button 
                  onClick={nextSlide} 
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition-all duration-300" 
                  aria-label="Next vehicle"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
                  {vehicleImages.map((_, index) => (
                    <button 
                      key={index} 
                      onClick={() => setCurrentSlide(index)} 
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentSlide === index ? "bg-white w-8" : "bg-white/60"}`} 
                      aria-label={`Go to vehicle ${index + 1}`}
                    ></button>
                  ))}
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Premium Mercedes-Benz Fleet</h3>
                <p className="text-gray-600 mb-6">
                  At Discover Switzerland, quality and comfort are our priority. Our Mercedes-Benz fleet combines elegance and functionality to make your experience in Switzerland perfect from the very first moment.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">{t.fleet.features.comfort.title}</h4>
                      <p className="text-sm text-gray-600">{t.fleet.features.comfort.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">{t.fleet.features.safety.title}</h4>
                      <p className="text-sm text-gray-600">{t.fleet.features.safety.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800">{t.fleet.features.capacity.title}</h4>
                      <p className="text-sm text-gray-600">{t.fleet.features.capacity.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Award className="text-yellow-500 w-5 h-5 mr-2" />
                  <span className="text-sm text-gray-700 font-medium">Certified Quality Service</span>
                </div>
              </motion.div>
            </div>
            
            {/* Testimonial */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="p-6 md:p-8">
                <div className="flex items-center mb-4">
                  <div className="flex items-center mr-4">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  </div>
                  <span className="text-gray-700 font-medium">5.0/5 on TripAdvisor</span>
                </div>
                
                <blockquote className="italic text-gray-600 mb-4">
                  "Discover Switzerland's vehicles are impeccable, comfortable, and modern. Our driver was very professional, and the children loved the WiFi and space. Without a doubt, the best way to explore the Alps."
                </blockquote>
                
                <div className="flex items-center">
                  <div>
                    <p className="font-medium text-gray-800">Maria Lopez</p>
                    <p className="text-sm text-gray-500">Swiss Alps Tour</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
};

export default Fleet;
