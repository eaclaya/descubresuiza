import { useState, useEffect, useRef } from "react";
import { ShieldCheck, Clock, Users, MountainSnow, CameraIcon, Compass } from "lucide-react";
import { motion } from "framer-motion";
import ImageCarousel from "./ImageCarousel";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import useEmblaCarousel from "embla-carousel-react";

const FeaturesSection = () => {
  const features = [{
    icon: <MountainSnow className="w-10 h-10" />,
    title: "Paisajes Alpinos",
    description: "Majestuosos Alpes suizos con picos nevados, glaciares impresionantes y vistas panorámicas que te dejarán sin aliento.",
    details: "Excursiones guiadas a más de 3.000 metros de altitud con equipo profesional y guías expertos."
  }, {
    icon: <CameraIcon className="w-10 h-10" />,
    title: "Lagos Cristalinos",
    description: "Explora los lagos más hermosos de Europa, perfectos para fotografía, navegación y momentos de relajación absoluta.",
    details: "Paseos en barco tradicional, kayak y actividades acuáticas en entornos naturales protegidos."
  }, {
    icon: <Compass className="w-10 h-10" />,
    title: "Trenes Panorámicos",
    description: "Viaja en los famosos trenes suizos que recorren rutas espectaculares entre montañas, valles y cascadas.",
    details: "Experiencias en el Glacier Express, Bernina Express y GoldenPass con ventanas panorámicas y servicio premium."
  }, {
    icon: <Users className="w-10 h-10" />,
    title: "Gastronomía Local",
    description: "Deléitate con fondues, raclettes, chocolates artesanales y otros manjares de la exquisita cocina suiza.",
    details: "Degustaciones guiadas, clases de cocina y visitas a productores locales de queso y chocolate."
  }, {
    icon: <ShieldCheck className="w-10 h-10" />,
    title: "Deportes de Invierno",
    description: "Esquí, snowboard y trineos en algunas de las mejores estaciones de esquí del mundo con nieve garantizada.",
    details: "Acceso a más de 200 estaciones de esquí, incluyendo Zermatt, St. Moritz y Verbier con instructores españoles."
  }, {
    icon: <Clock className="w-10 h-10" />,
    title: "Ciudades Históricas",
    description: "Visita ciudades como Zúrich, Ginebra, Berna y Lucerna con su rica historia, arquitectura y cultura.",
    details: "Tours guiados por cascos antiguos, museos de clase mundial y monumentos históricos únicos."
  }, {
    icon: <Users className="w-10 h-10" />,
    title: "Cultura y Tradiciones",
    description: "Descubre las fascinantes tradiciones suizas, desde la fabricación de relojes hasta festivales folclóricos.",
    details: "Participación en celebraciones locales, demostraciones artesanales y eventos culturales auténticos."
  }, {
    icon: <ImageCarousel className="w-10 h-10" />,
    title: "Rutas de Senderismo",
    description: "Más de 65.000 km de senderos señalizados a través de paisajes impresionantes para todos los niveles.",
    details: "Rutas temáticas, excursiones guiadas y senderos alpinos con mapas detallados y aplicaciones de navegación."
  }];

  const swissImages = [
    {
      url: "/lovable-uploads/9b192601-d91c-4cb0-a223-1049e991dd50.png",
      alt: "Matterhorn reflejado en un lago alpino de Suiza",
    },
    {
      url: "/lovable-uploads/8d56aa2f-d69f-4d8b-98d6-dabc5a1b38da.png",
      alt: "Bandera suiza ondeando con los Alpes suizos de fondo",
    },
    {
      url: "/lovable-uploads/c8e93392-4386-4e3b-90dd-5f921e699d0d.png",
      alt: "Ciudad de Zúrich con la iglesia Grossmünster y el río",
    },
    {
      url: "/lovable-uploads/0f347d2c-3948-4c40-9748-45af38e83013.png",
      alt: "Castillo a orillas de un lago en los Alpes suizos",
    },
    {
      url: "/lovable-uploads/b1ec4857-2d20-413c-a1ef-06f4d6c28851.png",
      alt: "Cascada majestuosa en los Alpes suizos con cabaña tradicional",
    },
    {
      url: "/lovable-uploads/22d7f98f-6688-411b-b7ff-542ed253550d.png",
      alt: "Pueblo suizo cubierto de nieve en invierno",
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const autoplayIntervalRef = useRef(null);

  useEffect(() => {
    if (emblaApi) {
      const autoplay = () => {
        if (emblaApi.canScrollNext()) {
          emblaApi.scrollNext();
        } else {
          emblaApi.scrollTo(0);
        }
      };

      autoplayIntervalRef.current = setInterval(autoplay, 5000);

      const onPointerDown = () => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current);
        }
      };

      const onPointerUp = () => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current);
        }
        autoplayIntervalRef.current = setInterval(autoplay, 5000);
      };

      emblaApi.on('pointerDown', onPointerDown);
      emblaApi.on('pointerUp', onPointerUp);

      return () => {
        if (autoplayIntervalRef.current) {
          clearInterval(autoplayIntervalRef.current);
          autoplayIntervalRef.current = null;
        }
        emblaApi.off('pointerDown', onPointerDown);
        emblaApi.off('pointerUp', onPointerUp);
      };
    }
  }, [emblaApi]);

  return <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            Experiencias Únicas
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Experiencias Inolvidables en Suiza
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Descubre lo mejor de Suiza con nuestros tours diseñados para mostrarte la esencia de este país alpino, desde sus paisajes naturales hasta su rica cultura y tradiciones centenarias.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.slice(0, 4).map((feature, index) => <div key={index} className="feature-card bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6 mx-auto text-red-600">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">{feature.title}</h3>
              <p className="text-gray-600 text-center mb-4">{feature.description}</p>
              <p className="text-sm text-gray-500 text-center border-t border-gray-100 pt-4">{feature.details}</p>
            </div>)}
        </div>
        
        <div className="mt-16 text-center">
          <Button asChild className="bg-white text-red-600 border border-red-600 hover:bg-red-50 px-6 py-2">
            <Link to="/experiencias">Ver más experiencias</Link>
          </Button>
        </div>
        
        <div className="mt-20 pt-16 border-t border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Nuestro Compromiso
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Por qué elegirnos para tu aventura suiza</h3>
              <p className="text-gray-600 mb-8">
                Con más de 15 años de experiencia organizando viajes a Suiza, nuestro equipo de expertos locales te garantiza una experiencia auténtica, personalizada y sin preocupaciones.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full text-red-600 mr-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium">Guías locales hispanohablantes</h4>
                    <p className="text-sm text-gray-500">Expertos que conocen cada rincón y hablan perfectamente español.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full text-red-600 mr-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium">Grupos reducidos</h4>
                    <p className="text-sm text-gray-500">Máximo 7 personas más el conductor para una experiencia personalizada y cómoda.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full text-red-600 mr-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium">Vehículos modernos y confortables</h4>
                    <p className="text-sm text-gray-500">Flota premium de vehículos Mercedes-Benz con todas las comodidades.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full text-red-600 mr-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium">Asistencia 24/7</h4>
                    <p className="text-sm text-gray-500">Soporte en español durante todo tu viaje para cualquier necesidad.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <div ref={emblaRef} className="overflow-hidden w-full h-full">
                <div className="flex h-full">
                  {swissImages.map((image, index) => (
                    <div key={index} className="flex-[0_0_100%] min-w-0 relative h-full">
                      <img 
                        src={image.url} 
                        alt={image.alt} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {swissImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => emblaApi && emblaApi.scrollTo(index)}
                    className="w-2 h-2 rounded-full bg-white/60 hover:bg-white transition-colors"
                    aria-label={`Ver imagen ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};

export default FeaturesSection;
