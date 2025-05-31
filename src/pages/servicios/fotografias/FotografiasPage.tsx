
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Calendar, Camera, Check, CreditCard, Clock } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
const FotografiasPage: React.FC = () => {
  return <>
      <Helmet>
        <title>Photography Services | Discover Switzerland</title>
        <meta name="description" content="Capture the most special moments of your trip to Switzerland with our professional photography sessions." />
      </Helmet>
      
      <Header />
      
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-red-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
                Premium Service
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Photography Services in Switzerland</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Capture the most special moments of your trip with our professional photography sessions in Switzerland's most stunning settings.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img alt="Photo session in the Swiss Alps" className="w-full h-[400px] object-cover" src="/lovable-uploads/f4bdb2a3-3109-430d-bb06-da8c2b1bf2c5.jpg" />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3">Professional photos in breathtaking locations</h2>
                  <p className="text-gray-600">
                    Our team of professional photographers will join you to capture the most special moments of your trip in Switzerland. Whether it's a session in the majestic Alps, charming lakes, or historic Swiss cities, we'll ensure you have unforgettable memories.
                  </p>
                </div>
                
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Clock className="h-5 w-5 text-red-600" />
                    <span className="text-sm">2-4 hours per session</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Camera className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Professional equipment</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-red-600" />
                    <span className="text-sm">From 250 CHF</span>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                    <Link to="/contacto" className="w-full">Book photo session</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Photography Packages</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                We offer different options so you can choose the one that best suits your needs. All packages include professional editing and high-quality digital delivery.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Basic Package */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Basic Package</h3>
                    <div className="text-3xl font-bold mt-2">250 CHF</div>
                    <p className="text-gray-500 mt-1">2-hour session</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">1 location of your choice</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">30 professionally edited photos</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Digital delivery within 7 days</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Pick-up from your hotel</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Book now</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Premium Package */}
              <Card className="border-2 border-red-600 relative hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 right-0 transform -translate-y-1/2 flex justify-center">
                  <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most popular
                  </span>
                </div>
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Premium Package</h3>
                    <div className="text-3xl font-bold mt-2">450 CHF</div>
                    <p className="text-gray-500 mt-1">4-hour session</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">2 locations of your choice</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">60 professionally edited photos</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Digital delivery within 5 days</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Pick-up from your hotel</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">5 high-quality prints</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Book now</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Luxury Package */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">Exclusive Package</h3>
                    <div className="text-3xl font-bold mt-2">750 CHF</div>
                    <p className="text-gray-500 mt-1">Full day</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Multiple locations</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">100+ professionally edited photos</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Digital delivery within 3 days</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Private transport for the whole day</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Printed photo album</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Highlight short video</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Book now</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Process</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                We work professionally to ensure your photo session is perfect and hassle-free.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Calendar className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Booking</h3>
                <p className="text-gray-600">
                  Contact us to coordinate the date, time, and location of your photo session. We will confirm availability and guide you through the process.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Camera className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">2. Session</h3>
                <p className="text-gray-600">
                  On the day of the session, our photographer will pick you up at your hotel and guide you throughout the experience to capture the best moments in the chosen locations.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Delivery</h3>
                <p className="text-gray-600">
                  After the session, our professional editing team will work on your photos and deliver them to you in high-resolution digital format within the agreed timeframe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to capture unforgettable memories?</h2>
            <p className="mb-8 text-lg opacity-90">
              Don't miss the opportunity to take home the best memories of your trip to Switzerland. Our professional photographers are ready to help you create memorable moments.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                <Link to="/contacto" className="w-full">Book session now</Link>
              </Button>
              <Button variant="outline" className="border-white text-lg py-6 bg-slate-50 text-zinc-950">
                <Link to="/servicios" className="w-full">View all services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Here we answer some of the most common questions about our photography services.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">What happens if it rains on my session day?</h3>
                <p className="text-gray-600">
                  If the weather is not favorable, we can reschedule the session at no additional cost or adapt it to interesting indoor locations according to your package.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">In which languages is the service available?</h3>
                <p className="text-gray-600">Our photographers speak Spanish, English, French, Arabic, and Italian, so communication won't be a problem during your session.</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">When will I receive my photos?</h3>
                <p className="text-gray-600">
                  Depending on the package, your photos will be ready between 3 and 7 days after the session. You will receive them through a private download link.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">Can I request specific locations?</h3>
                <p className="text-gray-600">
                  Absolutely! If you have a specific place in mind, let us know and we'll evaluate if it's possible to include it in your session based on time and distance.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">What should I bring for my photo session?</h3>
                <p className="text-gray-600">
                  We recommend bringing 2-3 outfits and accessories that complement your style. The day before your session, we will send you specific recommendations.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">Can I buy additional photos?</h3>
                <p className="text-gray-600">
                  Yes, if you would like more photos than those included in your package, you can select and purchase them for an additional cost after receiving your preliminary gallery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>;
};
export default FotografiasPage;
