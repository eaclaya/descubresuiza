
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { 
  Briefcase, 
  TrendingUp, 
  Lightbulb,  // Changed from LightBulb to Lightbulb
  UserCheck, 
  Globe, 
  CalendarCheck, 
  Building, 
  BadgeCheck,
  MessageSquareText,
  HandshakeIcon,
  FileText
} from "lucide-react";
import SwissProgressBar from "@/components/SwissProgressBar";

const ConsultoriaPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Consultoría para Viajes a Suiza | Descubre Suiza</title>
        <meta name="description" content="Servicios de consultoría especializada para planificar tu viaje o establecimiento en Suiza. Asesoramiento profesional personalizado para turismo, negocios y relocalización." />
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
                Servicio Especializado
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Consultoría Suiza</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Asesoramiento personalizado para planificar tu viaje, establecimiento o negocio en Suiza con expertos locales que conocen el país a la perfección.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1523287409476-a6c929cb4121?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Consultoría personalizada en Suiza" 
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3">Experiencia local para decisiones informadas</h2>
                  <p className="text-gray-600">
                    Nuestro equipo de consultores suizos y expertos en el país te ofrecen un asesoramiento personalizado para que puedas tomar las mejores decisiones, ya sea para un viaje turístico, establecer un negocio o planificar tu relocalización a Suiza.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Negocios</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <Globe className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Relocalización</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <CalendarCheck className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Planificación</span>
                  </div>
                  <div className="bg-red-50 px-3 py-2 rounded-lg flex items-center gap-2">
                    <UserCheck className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Personalizado</span>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                    <Link to="/contacto" className="w-full">Solicitar consultoría</Link>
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
              <h2 className="text-3xl font-bold mb-4">Nuestros Servicios de Consultoría</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Ofrecemos asesoramiento especializado en diferentes áreas para adaptarnos a tus necesidades específicas.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Turismo */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="h-8 w-8 text-red-600" />
                    </div>
                  </div>
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold mb-2">Consultoría Turística</h3>
                    <p className="text-gray-600">
                      Planificación personalizada de itinerarios, recomendaciones exclusivas y optimización de tu experiencia en Suiza.
                    </p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Diseño de itinerarios a medida</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Recomendaciones de alojamiento</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Experiencias locales exclusivas</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Optimización de presupuesto</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Solicitar información</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Negocios */}
              <Card className="border-2 border-red-600 relative hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 right-0 transform -translate-y-1/2 flex justify-center">
                  <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Más popular
                  </span>
                </div>
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                      <Building className="h-8 w-8 text-red-600" />
                    </div>
                  </div>
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold mb-2">Consultoría de Negocios</h3>
                    <p className="text-gray-600">
                      Asesoramiento para empresas que desean establecerse o hacer negocios en el mercado suizo.
                    </p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Estudio del mercado suizo</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Marco legal y fiscalidad</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Contactos comerciales</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Estrategia de entrada al mercado</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Asesoría continua</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Solicitar información</Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Relocalización */}
              <Card className="border border-gray-200 hover:shadow-md transition-all">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                      <Globe className="h-8 w-8 text-red-600" />
                    </div>
                  </div>
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold mb-2">Consultoría de Relocalización</h3>
                    <p className="text-gray-600">
                      Guía completa para personas que desean mudarse, estudiar o trabajar en Suiza.
                    </p>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Visados y permisos de residencia</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Búsqueda de vivienda</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Sistema educativo y sanitario</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Adaptación cultural</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Trámites administrativos</span>
                    </li>
                    <li className="flex items-start">
                      <BadgeCheck className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Oportunidades laborales</span>
                    </li>
                  </ul>
                  
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Link to="/contacto" className="w-full">Solicitar información</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Nuestro Proceso de Consultoría</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Un enfoque estructurado para entender tus necesidades y brindarte soluciones personalizadas.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center relative">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600 relative z-10">
                  <MessageSquareText className="h-8 w-8" />
                </div>
                <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-red-200 -z-0"></div>
                <h3 className="text-xl font-bold mb-3">1. Consulta Inicial</h3>
                <p className="text-gray-600">
                  Evaluamos tus necesidades, objetivos y expectativas específicas para comprender tu situación particular.
                </p>
              </div>
              
              <div className="text-center relative">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600 relative z-10">
                  <LightBulb className="h-8 w-8" />
                </div>
                <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-red-200 -z-0"></div>
                <h3 className="text-xl font-bold mb-3">2. Análisis y Estrategia</h3>
                <p className="text-gray-600">
                  Desarrollamos un plan personalizado basado en nuestro conocimiento local y tu situación específica.
                </p>
              </div>
              
              <div className="text-center relative">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600 relative z-10">
                  <FileText className="h-8 w-8" />
                </div>
                <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-red-200 -z-0"></div>
                <h3 className="text-xl font-bold mb-3">3. Propuesta Detallada</h3>
                <p className="text-gray-600">
                  Presentamos recomendaciones, soluciones y pasos a seguir para alcanzar tus objetivos en Suiza.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600 relative z-10">
                  <UserCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">4. Implementación y Seguimiento</h3>
                <p className="text-gray-600">
                  Te acompañamos durante todo el proceso, ofreciendo soporte continuo y ajustando la estrategia según sea necesario.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Lo Que Dicen Nuestros Clientes</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Descubre por qué confían en nuestra consultoría para sus proyectos en Suiza.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Gracias a su consultoría, logramos establecer nuestra empresa en Zúrich en tiempo récord. Su conocimiento del mercado local y contactos fueron invaluables."
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-red-200 flex items-center justify-center mr-3">
                    <span className="font-semibold text-red-600">MG</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Miguel González</h4>
                    <p className="text-sm text-gray-500">CEO, TechSolutions</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "El itinerario personalizado que diseñaron para nuestra familia fue perfecto. Conocían lugares increíbles fuera de las rutas turísticas habituales."
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-red-200 flex items-center justify-center mr-3">
                    <span className="font-semibold text-red-600">LM</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Laura Martínez</h4>
                    <p className="text-sm text-gray-500">Familia de 4, Madrid</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Su ayuda con los trámites de relocalización y búsqueda de vivienda fue fundamental. Nos ahorraron meses de trabajo y complicaciones."
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-red-200 flex items-center justify-center mr-3">
                    <span className="font-semibold text-red-600">AS</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Adrián Sánchez</h4>
                    <p className="text-sm text-gray-500">Profesional relocado, Barcelona</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">¿Listo para dar el siguiente paso en Suiza?</h2>
            <p className="mb-8 text-lg opacity-90">
              Nuestros consultores expertos están preparados para ayudarte a alcanzar tus objetivos, ya sea un viaje turístico, establecer un negocio o relocalizarte en Suiza.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                <Link to="/contacto" className="w-full">Solicitar consultoría</Link>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-red-700 text-lg py-6">
                <Link to="/servicios" className="w-full">Ver todos los servicios</Link>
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
              <h2 className="text-3xl font-bold mb-4">Preguntas Frecuentes</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Respuestas a las dudas más comunes sobre nuestros servicios de consultoría.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Cómo se desarrollan las sesiones de consultoría?</h3>
                <p className="text-gray-600">
                  Las sesiones pueden ser presenciales en Suiza o virtuales mediante videoconferencia. Comenzamos con una evaluación inicial, seguida de sesiones específicas según tus necesidades.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿En qué idiomas ofrecen el servicio?</h3>
                <p className="text-gray-600">
                  Nuestro equipo de consultores ofrece servicios en español, inglés, alemán, francés e italiano, facilitando la comunicación con clientes internacionales.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Cuánto tiempo dura el proceso de consultoría?</h3>
                <p className="text-gray-600">
                  La duración varía según el tipo de consultoría y la complejidad del caso. Para planificación turística, entre 1-2 semanas; para negocios o relocalización, de 1 a 3 meses.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Qué información necesito proporcionar inicialmente?</h3>
                <p className="text-gray-600">
                  Para una evaluación preliminar, necesitamos información básica sobre tus objetivos, plazos, presupuesto y requisitos específicos relacionados con tus planes en Suiza.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Pueden ayudarme con trámites legales en Suiza?</h3>
                <p className="text-gray-600">
                  Sí, trabajamos con un equipo de abogados y expertos que pueden guiarte en aspectos legales, aunque para algunos trámites específicos te pondremos en contacto con especialistas.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-3">¿Cuál es la inversión para los servicios de consultoría?</h3>
                <p className="text-gray-600">
                  El costo varía según el tipo y alcance del servicio. Ofrecemos paquetes personalizados con diferentes niveles de inversión. Contáctanos para recibir un presupuesto adaptado a tus necesidades.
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

export default ConsultoriaPage;
