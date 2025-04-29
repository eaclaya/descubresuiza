
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, Send, User, Calendar } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import { useToast } from "@/components/ui/use-toast";

const Contact_EN = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send the form data to a server
    setFormSubmitted(true);
    toast({
      title: "Message sent",
      description: "We'll get back to you as soon as possible",
      variant: "default"
    });

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormSubmitted(false);
      (e.target as HTMLFormElement).reset();
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Contact Us | Discover Switzerland</title>
        <meta 
          name="description" 
          content="Contact us to plan your trip to Switzerland or to answer any questions about our tours and services. We're here to help you." 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/contacto" />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white py-[80px]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-red-600 mb-4">Contact Us</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                We're here to answer all your questions about our tours in Switzerland. Our team of experts will help you plan the perfect trip.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                  {formSubmitted ? (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg mb-4">
                      <p className="font-medium">Message sent successfully!</p>
                      <p className="text-sm">We will contact you as soon as possible.</p>
                    </div>
                  ) : null}
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                          </div>
                          <input 
                            type="text" 
                            id="nombre" 
                            required 
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                            placeholder="Your name" 
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-400" />
                          </div>
                          <input 
                            type="email" 
                            id="email" 
                            required 
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                            placeholder="your@email.com" 
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">Phone (optional)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Phone className="h-5 w-5 text-gray-400" />
                          </div>
                          <input 
                            type="tel" 
                            id="telefono" 
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                            placeholder="+41 783091813" 
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="fecha" className="block text-sm font-medium text-gray-700 mb-1">Approximate travel date</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-gray-400" />
                          </div>
                          <input 
                            type="text" 
                            id="fecha" 
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                            placeholder="Month / Year" 
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="tour" className="block text-sm font-medium text-gray-700 mb-1">Tour of interest</label>
                      <select 
                        id="tour" 
                        className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
                      >
                        <option value="">Select a tour</option>
                        <option value="suiza-esencial">Essential Switzerland</option>
                        <option value="suiza-panoramica">Panoramic Switzerland</option>
                        <option value="gran-tour-suizo">Grand Swiss Tour</option>
                        <option value="aventura-alpina">Alpine Adventure</option>
                        <option value="invierno-magico">Magical Winter</option>
                        <option value="tour-personalizado">Custom Tour</option>
                      </select>
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                      <textarea 
                        id="mensaje" 
                        rows={4} 
                        required 
                        className="block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500" 
                        placeholder="How can we help you?"
                      ></textarea>
                    </div>
                    
                    <div className="flex items-start mb-6">
                      <div className="flex items-center h-5">
                        <input 
                          id="terminos" 
                          type="checkbox" 
                          required 
                          className="focus:ring-red-500 h-4 w-4 text-red-600 border-gray-300 rounded" 
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor="terminos" className="text-gray-600">
                          I accept the <a href="#" className="text-red-600 hover:underline">privacy policy</a> and the processing of my data
                        </label>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-red-600 hover:bg-red-700 text-white py-3 flex items-center justify-center"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      Send message
                    </Button>
                  </form>
                </div>
              </div>
              
              <div>
                <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
                  <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Phone</h3>
                        <p className="text-gray-600">Monday to Friday: 9:00 - 18:00</p>
                        <a href="tel:+41783091813" className="text-red-600 hover:underline font-medium">+41 783091813</a>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Email</h3>
                        <p className="text-gray-600">We respond within 24-48h</p>
                        <a href="mailto:info@discoverswitzerland.com" className="text-red-600 hover:underline font-medium">info@discoverswitzerland.com</a>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Main office</h3>
                        <p className="text-gray-600">Wilenstrasse 36</p>
                        <p className="text-gray-600">9532 Rickenbach (Thurgau), Switzerland</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-red-100 rounded-full p-3 text-red-600 mr-4">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Office hours</h3>
                        <p className="text-gray-600">Monday to Friday: 9:00 - 18:00</p>
                        <p className="text-gray-600">Saturday: 10:00 - 14:00 (CET)</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2702.0969400412136!2d8.536984712502773!3d47.37276127125445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900a08cc0e6e51%3A0xf5c698b65f8c52a7!2sBahnhofstrasse%2C%208001%20Z%C3%BCrich%2C%20Switzerland!5e0!3m2!1sen!2suk!4v1680179339918!5m2!1sen!2suk" 
                    width="100%" 
                    height="300" 
                    style={{ border: 0 }} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade" 
                    title="Location of our main office"
                  ></iframe>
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

export default Contact_EN;
