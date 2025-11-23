
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Calendar, Camera, Check, CreditCard, Clock } from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";
import { useTranslation } from "react-i18next";

const FotografiasPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t('photography.meta.title')}</title>
        <meta name="description" content={t('photography.meta.description')} />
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
                {t('photography.hero.badge')}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">{t('photography.hero.title')}</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('photography.hero.description')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img alt={t('photography.hero.imageAlt')} className="w-full h-[400px] object-cover" src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/f4bdb2a3-3109-430d-bb06-da8c2b1bf2c5.jpg" />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3">{t('photography.hero.subtitle')}</h2>
                  <p className="text-gray-600">
                    {t('photography.hero.detailedDescription')}
                  </p>
                </div>
                
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Clock className="h-5 w-5 text-red-600" />
                    <span className="text-sm">{t('photography.hero.duration')}</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Camera className="h-5 w-5 text-red-600" />
                    <span className="text-sm">{t('photography.hero.equipment')}</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-red-600" />
                    <span className="text-sm">{t('photography.hero.price')}</span>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                    <Link to="/contacto" className="w-full">{t('photography.hero.bookButton')}</Link>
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
              <h2 className="text-3xl font-bold mb-4">{t('photography.packages.title')}</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {t('photography.packages.description')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Basic Package */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">{t('photography.packages.basic.title')}</h3>
                    <div className="text-3xl font-bold mt-2">{t('photography.packages.basic.price')}</div>
                    <p className="text-gray-500 mt-1">{t('photography.packages.basic.duration')}</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.basic.feature1')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.basic.feature2')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.basic.feature3')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.basic.feature4')}</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">{t('photography.packages.bookNow')}</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Premium Package */}
              <Card className="border-2 border-red-600 relative hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 right-0 transform -translate-y-1/2 flex justify-center">
                  <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    {t('photography.packages.mostPopular')}
                  </span>
                </div>
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">{t('photography.packages.premium.title')}</h3>
                    <div className="text-3xl font-bold mt-2">{t('photography.packages.premium.price')}</div>
                    <p className="text-gray-500 mt-1">{t('photography.packages.premium.duration')}</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.premium.feature1')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.premium.feature2')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.premium.feature3')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.premium.feature4')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.premium.feature5')}</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">{t('photography.packages.bookNow')}</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Luxury Package */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold">{t('photography.packages.exclusive.title')}</h3>
                    <div className="text-3xl font-bold mt-2">{t('photography.packages.exclusive.price')}</div>
                    <p className="text-gray-500 mt-1">{t('photography.packages.exclusive.duration')}</p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.exclusive.feature1')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.exclusive.feature2')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.exclusive.feature3')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.exclusive.feature4')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.exclusive.feature5')}</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{t('photography.packages.exclusive.feature6')}</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">{t('photography.packages.bookNow')}</Link>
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
              <h2 className="text-3xl font-bold mb-4">{t('photography.process.title')}</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {t('photography.process.description')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Calendar className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('photography.process.step1.title')}</h3>
                <p className="text-gray-600">
                  {t('photography.process.step1.description')}
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Camera className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('photography.process.step2.title')}</h3>
                <p className="text-gray-600">
                  {t('photography.process.step2.description')}
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('photography.process.step3.title')}</h3>
                <p className="text-gray-600">
                  {t('photography.process.step3.description')}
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
            <h2 className="text-3xl font-bold mb-6">{t('photography.cta.title')}</h2>
            <p className="mb-8 text-lg opacity-90">
              {t('photography.cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                <Link to="/contacto" className="w-full">{t('photography.cta.bookNow')}</Link>
              </Button>
              <Button variant="outline" className="border-white text-lg py-6 bg-slate-50 text-zinc-950">
                <Link to="/servicios" className="w-full">{t('photography.cta.viewServices')}</Link>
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
              <h2 className="text-3xl font-bold mb-4">{t('photography.faq.title')}</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {t('photography.faq.description')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">{t('photography.faq.weather.question')}</h3>
                <p className="text-gray-600">
                  {t('photography.faq.weather.answer')}
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">{t('photography.faq.languages.question')}</h3>
                <p className="text-gray-600">{t('photography.faq.languages.answer')}</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">{t('photography.faq.delivery.question')}</h3>
                <p className="text-gray-600">
                  {t('photography.faq.delivery.answer')}
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">{t('photography.faq.locations.question')}</h3>
                <p className="text-gray-600">
                  {t('photography.faq.locations.answer')}
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">{t('photography.faq.whatToBring.question')}</h3>
                <p className="text-gray-600">
                  {t('photography.faq.whatToBring.answer')}
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">{t('photography.faq.additionalPhotos.question')}</h3>
                <p className="text-gray-600">
                  {t('photography.faq.additionalPhotos.answer')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default FotografiasPage;
