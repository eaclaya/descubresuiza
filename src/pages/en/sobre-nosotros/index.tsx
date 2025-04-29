
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { UserCheck, Award, ThumbsUp, Clock, MapPin, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const AboutUs_EN = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>About Us | Discover Switzerland | Expert Local Guides</title>
        <meta 
          name="description" 
          content="Learn about Discover Switzerland, our team of expert guides, our history and our commitment to providing exceptional customized tours throughout Switzerland." 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/sobre-nosotros" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-red-700 to-red-900 py-20">
          <div className="container mx-auto px-4 relative z-10 text-white text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Discover Switzerland</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto">
              We are a team of passionate guides committed to showing you the most beautiful corners of Switzerland
            </p>
          </div>
        </section>
        
        {/* Our Story Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                  Our Story
                </span>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  15+ years discovering Switzerland
                </h2>
                <p className="text-gray-600 mb-6">
                  Discover Switzerland was born in 2009 from the passion of a group of Swiss tour guides who wanted to share the wonders of their country with visitors from all over the world. What began as a small project has grown into one of the most recognized tour companies in Switzerland.
                </p>
                <p className="text-gray-600 mb-6">
                  Our mission is to provide unique and personalized experiences that go beyond traditional tourism. We don't just show places; we tell their stories, share their traditions, and reveal their secrets.
                </p>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-red-600">15+</p>
                    <p className="text-sm text-gray-500">Years of experience</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-red-600">10k+</p>
                    <p className="text-sm text-gray-500">Happy customers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-red-600">5</p>
                    <p className="text-sm text-gray-500">Languages</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="/lovable-uploads/b78ed0b9-6570-4415-bd64-8395c90333b9.png" 
                  alt="Guides from Discover Switzerland" 
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute -bottom-5 -left-5 bg-white p-4 rounded-lg shadow-lg">
                  <div className="flex items-center">
                    <Award className="text-yellow-500 h-8 w-8 mr-3" />
                    <div>
                      <p className="font-bold text-gray-800">Top-rated operator</p>
                      <p className="text-sm text-gray-500">TripAdvisor Travelers' Choice</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Values Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Our Values
              </span>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                What makes us different
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                At Discover Switzerland, we are guided by core values that define who we are and how we work. These principles are reflected in every experience we create.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <UserCheck className="h-12 w-12 text-red-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Personalized Service</h3>
                <p className="text-gray-600">
                  We offer tailor-made experiences that adapt to your interests, pace, and preferences. Each tour is a unique creation.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <ThumbsUp className="h-12 w-12 text-red-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Excellence</h3>
                <p className="text-gray-600">
                  We are committed to excellence in every detail, from the planning of the itinerary to the execution of each tour, always exceeding expectations.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Heart className="h-12 w-12 text-red-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Passion</h3>
                <p className="text-gray-600">
                  Our love for Switzerland and its culture is the driving force behind everything we do. We don't just work as guides; we share our passion.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Team Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Our Team
              </span>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Meet our expert guides
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Our team is made up of passionate professionals with deep knowledge of Swiss history, culture, and geography. All our guides are certified and multilingual.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Team Member */}
              <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="/lovable-uploads/7564c364-89b0-4cc3-9a92-5981e355a1ba.png" 
                    alt="Ana Martínez" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">Ana Martínez</h3>
                  <p className="text-red-600 text-sm mb-3">Founder & Head Guide</p>
                  <p className="text-gray-600 text-sm mb-3">
                    Swiss-Spanish expert with over 20 years of experience. Specialized in art and history tours.
                  </p>
                  <p className="text-gray-500 text-sm">
                    Languages: Spanish, English, German, French
                  </p>
                </div>
              </div>
              
              {/* Team Member */}
              <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="/lovable-uploads/716977a1-a9e6-4579-82d0-6acd876a3cc7.png"  
                    alt="Thomas Müller" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">Thomas Müller</h3>
                  <p className="text-red-600 text-sm mb-3">Mountain Guide</p>
                  <p className="text-gray-600 text-sm mb-3">
                    Former professional mountaineer and alpine guide. Expert in tours of the Swiss Alps and adventure activities.
                  </p>
                  <p className="text-gray-500 text-sm">
                    Languages: German, English, French
                  </p>
                </div>
              </div>
              
              {/* Team Member */}
              <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="/lovable-uploads/9a1d586b-a896-43ee-8189-841f41ef4bd7.png" 
                    alt="Sophie Dubois" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">Sophie Dubois</h3>
                  <p className="text-red-600 text-sm mb-3">Cultural Guide</p>
                  <p className="text-gray-600 text-sm mb-3">
                    Historian specialized in Swiss art and architecture. Expert in museum tours and cultural heritage.
                  </p>
                  <p className="text-gray-500 text-sm">
                    Languages: French, English, Italian
                  </p>
                </div>
              </div>
              
              {/* Team Member */}
              <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="/lovable-uploads/16fc6538-2427-4b13-8434-c353ae9d3034.png"  
                    alt="Marco Rossi" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">Marco Rossi</h3>
                  <p className="text-red-600 text-sm mb-3">Gastronomy Specialist</p>
                  <p className="text-gray-600 text-sm mb-3">
                    Former chef now dedicated to gastronomic tours. Expert in Swiss culinary traditions and wine routes.
                  </p>
                  <p className="text-gray-500 text-sm">
                    Languages: Italian, English, German
                  </p>
                </div>
              </div>
              
            </div>
            
            <div className="text-center mt-12">
              <Link to="/en/nuestro-equipo">
                <Button className="bg-red-600 hover:bg-red-700">
                  View all our team
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Location Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2702.0969400412136!2d8.536984712502773!3d47.37276127125445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900a08cc0e6e51%3A0xf5c698b65f8c52a7!2sBahnhofstrasse%2C%208001%20Z%C3%BCrich%2C%20Switzerland!5e0!3m2!1sen!2suk!4v1680179339918!5m2!1sen!2suk" 
                  width="100%" 
                  height="450" 
                  style={{ border: 0 }} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map showing our office location in Zurich"
                  className="rounded-lg shadow-lg"
                ></iframe>
              </div>
              <div className="order-1 md:order-2">
                <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                  Our Location
                </span>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Find us in Zurich
                </h2>
                <p className="text-gray-600 mb-6">
                  Our main office is located in the heart of Zurich, easily accessible from the main train station and close to the city's main attractions.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="text-red-600 h-5 w-5 mt-0.5 mr-3" />
                    <div>
                      <h3 className="font-bold text-gray-800">Address</h3>
                      <p className="text-gray-600">Wilenstrasse 36</p>
                      <p className="text-gray-600">9532 Rickenbach (Thurgau), Switzerland</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Clock className="text-red-600 h-5 w-5 mt-0.5 mr-3" />
                    <div>
                      <h3 className="font-bold text-gray-800">Office Hours</h3>
                      <p className="text-gray-600">Monday - Friday: 9:00 - 18:00</p>
                      <p className="text-gray-600">Saturdays: 10:00 - 14:00</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Link to="/en/contacto">
                    <Button className="bg-red-600 hover:bg-red-700">
                      Contact Us
                    </Button>
                  </Link>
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

export default AboutUs_EN;
