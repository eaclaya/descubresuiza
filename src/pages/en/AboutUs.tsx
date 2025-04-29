
import React from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Check, Users, Globe, Award } from "lucide-react";

const AboutUs = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>About Us | Discover Switzerland | Local Experts</title>
        <meta name="description" content="Learn about Discover Switzerland, our expert guides team, our history since 2019 and our commitment to creating memorable experiences in Switzerland." />
        <meta name="keywords" content="discover switzerland, swiss guides, swiss tour company, switzerland experts, about discover switzerland" />
        <link rel="canonical" href="https://descubresuiza.com/en/about-us" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24">
        <section className="relative py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl font-bold mb-4">About Discover Switzerland</h1>
              <p className="text-xl opacity-90 max-w-xl mx-auto">
                Your trusted partner for authentic Swiss experiences since 2019
              </p>
            </motion.div>
          </div>
        </section>
        
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-gray-600 mb-6">
                  Discover Switzerland was founded in 2019 by a team of passionate Swiss travel experts with a simple mission: to share the authentic beauty and culture of Switzerland with visitors from around the world.
                </p>
                <p className="text-gray-600 mb-6">
                  What started as a small operation with personalized tours in Zurich quickly grew into a comprehensive tour company offering experiences throughout Switzerland's most beautiful regions.
                </p>
                <p className="text-gray-600">
                  Today, we pride ourselves on creating memorable, authentic experiences that go beyond the typical tourist attractions. Our team of expert local guides brings deep knowledge, passion, and personal connections that transform an ordinary visit into a truly unforgettable journey.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png"
                  alt="Discover Switzerland team"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-gray-600">
                At the core of our company are values that guide everything we do, from planning personalized itineraries to delivering exceptional experiences.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Personal Connection</h3>
                <p className="text-gray-600">
                  We believe in creating genuine relationships with our clients, understanding their interests, and tailoring experiences that resonate with them personally.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Local Expertise</h3>
                <p className="text-gray-600">
                  Our guides are not just professionals but passionate locals who share insider knowledge and hidden gems that you won't find in guidebooks.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Excellence</h3>
                <p className="text-gray-600">
                  We strive for excellence in every aspect of our service, from planning to execution, ensuring that each experience exceeds expectations.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us</h2>
              
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <Check className="h-6 w-6 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold">Expert Local Guides</h3>
                    <p className="text-gray-600">Our guides are certified professionals with deep knowledge of Swiss history, culture, and hidden gems.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <Check className="h-6 w-6 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold">Personalized Experiences</h3>
                    <p className="text-gray-600">Every tour is customizable to your interests, pace, and preferences - no cookie-cutter experiences.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <Check className="h-6 w-6 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold">Small Groups</h3>
                    <p className="text-gray-600">We keep our group sizes small (maximum 8 people) to ensure a personalized and intimate experience.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <Check className="h-6 w-6 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold">5-Star Reviews</h3>
                    <p className="text-gray-600">We're proud of our 95% satisfaction rate and numerous 5-star reviews on TripAdvisor and Google.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <Check className="h-6 w-6 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold">Multilingual Service</h3>
                    <p className="text-gray-600">Our guides speak fluent English, Spanish, German, and French to ensure clear communication and cultural insights.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">Ready to Explore Switzerland with Us?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join us for an unforgettable journey through Switzerland's breathtaking landscapes, charming cities, and rich cultural heritage.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/en/tours" className="bg-white text-red-600 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Browse Our Tours
              </a>
              <a href="/en/contact" className="bg-transparent border-2 border-white text-white py-3 px-6 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default AboutUs;
