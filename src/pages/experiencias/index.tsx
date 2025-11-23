
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Clock, Coffee, Building, CreditCard, Utensils, Candy, Mountain, Droplets, Trees, Watch, Car, Rocket, ChevronRight, Mail } from "lucide-react";

const ExperienciasEnSuiza = () => {
  const { t } = useTranslation();

  return <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t("experiences.hero.title")} | Descubre Suiza</title>
        <meta name="description" content={t("experiences.hero.subtitle")} />
        <meta name="keywords" content="experiencias suiza, cultura suiza, gastronomía suiza, paisajes suizos, innovación suiza, relojes suizos, chocolate suizo" />
      </Helmet>
      
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10"></div>
        <img src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/79a4a6ce-4011-4cdc-9b80-8463ae92b068.png" alt="Paisaje alpino de Suiza" className="absolute inset-0 w-full h-full object-cover" />
        <div className="container mx-auto px-4 h-full flex items-center relative z-20">
          <div className="max-w-3xl">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t("experiences.hero.title")}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-white/90 mb-8 leading-relaxed">
              {t("experiences.hero.subtitle")}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
              <Link to="/contacto">
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                  {t("experiences.hero.cta")}
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">{t("experiences.intro.title")}</h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">{t("experiences.intro.paragraph")}</p>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full">
                <Clock className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-sm font-medium">{t("experiences.intro.tradition")}</span>
              </div>
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full">
                <Mountain className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-sm font-medium">{t("experiences.intro.nature")}</span>
              </div>
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full">
                <Utensils className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-sm font-medium">{t("experiences.intro.gastronomy")}</span>
              </div>
              <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full">
                <Rocket className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-sm font-medium">{t("experiences.intro.innovation")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Cultura y Tradiciones */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="mb-12 text-center">
            <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
              {t("experiences.culture.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("experiences.culture.title")}</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">{t("experiences.culture.paragraph")}</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Relojes Suizos */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-60 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Relojería suiza tradicional" className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" />
              </div>
              <div className="p-6">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <Watch className="h-5 w-5 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("experiences.culture.watchTitle")}</h3>
                <p className="text-gray-700 mb-4">
                  {t("experiences.culture.watchText")}
                </p>
                <Link to="/contacto" className="text-red-600 font-medium flex items-center hover:text-red-700">
                  {t("experiences.culture.watchCta")} <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
            
            {/* Museos y Patrimonio */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-60 overflow-hidden">
                <img alt="Museo suizo" className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/30fe4fe5-3b6c-45ba-a6ae-132d4d5ff06e.jpg" />
              </div>
              <div className="p-6">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <Building className="h-5 w-5 text-red-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("experiences.culture.museumTitle")}</h3>
                <p className="text-gray-700 mb-4">
                  {t("experiences.culture.museumText")}
                </p>
                <Link to="/contacto" className="text-red-600 font-medium flex items-center hover:text-red-700">
                  {t("experiences.culture.museumCta")} <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Gastronomía */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                {t("experiences.gastronomy.badge")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("experiences.gastronomy.title")}</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {t("experiences.gastronomy.paragraph")}
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Candy className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t("experiences.gastronomy.chocolateTitle")}</h3>
                    <p className="text-gray-700">
                      {t("experiences.gastronomy.chocolateText")}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Utensils className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t("experiences.gastronomy.fondueTitle")}</h3>
                    <p className="text-gray-700">
                      {t("experiences.gastronomy.fondueText")}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Coffee className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t("experiences.gastronomy.beerTitle")}</h3>
                    <p className="text-gray-700">
                      {t("experiences.gastronomy.beerText")}
                    </p>
                  </div>
                </div>
              </div>
              
              <Link to="/contacto">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  {t("experiences.gastronomy.cta")}
                </Button>
              </Link>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-xl overflow-hidden">
              <img alt="Gastronomía suiza" className="absolute inset-0 w-full h-full object-cover" src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/620e1156-c14c-40ee-801c-8d2553019021.png" />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Innovación y Diseño */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 relative h-[500px] rounded-xl overflow-hidden">
              <img alt="Innovación suiza" className="absolute inset-0 w-full h-full object-cover" src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/785b037e-217d-45d4-8466-ca2abc689215.jpg" />
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="order-1 lg:order-2">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                {t("experiences.innovation.badge")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("experiences.innovation.title")}</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {t("experiences.innovation.paragraph")}
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Watch className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t("experiences.innovation.watchTitle")}</h3>
                    <p className="text-gray-700">
                      {t("experiences.innovation.watchText")}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Car className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t("experiences.innovation.carTitle")}</h3>
                    <p className="text-gray-700">
                      {t("experiences.innovation.carText")}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <Rocket className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t("experiences.innovation.rocketTitle")}</h3>
                    <p className="text-gray-700">
                      {t("experiences.innovation.rocketText")}
                    </p>
                  </div>
                </div>
              </div>
              
              <Link to="/contacto">
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  {t("experiences.innovation.cta")}
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold mb-6">
              {t("experiences.cta.title")}
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg mb-8">
              {t("experiences.cta.paragraph")}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contacto">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                  {t("experiences.cta.contact")}
                  <Mail className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/tours">
                <Button size="lg" variant="outline" className="border-white text-slate-800 bg-slate-50">
                  {t("experiences.cta.explore")}
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Testimonios Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="mb-12 text-center">
            <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
              {t("experiences.testimonials.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("experiences.testimonials.title")}</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              {t("experiences.testimonials.paragraph")}
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map(star => <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                </svg>)}
              </div>
              <p className="text-gray-700 mb-4">
                {t("experiences.testimonials.maria.text")}
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white text-lg font-bold">
                    M
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">{t("experiences.testimonials.maria.name")}</h4>
                  <p className="text-sm text-gray-500">{t("experiences.testimonials.maria.location")}</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map(star => <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                </svg>)}
              </div>
              <p className="text-gray-700 mb-4">
                {t("experiences.testimonials.carlos.text")}
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white text-lg font-bold">
                    C
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">{t("experiences.testimonials.carlos.name")}</h4>
                  <p className="text-sm text-gray-500">{t("experiences.testimonials.carlos.location")}</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                {[1, 2, 3, 4, 5].map(star => <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                </svg>)}
              </div>
              <p className="text-gray-700 mb-4">
                {t("experiences.testimonials.ana.text")}
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white text-lg font-bold">
                    A
                  </div>
                </div>
                <div>
                  <h4 className="font-medium">{t("experiences.testimonials.ana.name")}</h4>
                  <p className="text-sm text-gray-500">{t("experiences.testimonials.ana.location")}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>;
};
export default ExperienciasEnSuiza;

