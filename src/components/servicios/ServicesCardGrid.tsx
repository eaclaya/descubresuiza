
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, Mountain, Globe, MapPin, Camera, Car, HeartHandshake, Clock, CreditCard, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface ServiceFeature {
  feature: string;
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  highlight?: boolean;
}

const ServiceFeatureItem: React.FC<ServiceFeature> = ({ feature }) => {
  return (
    <li className="flex items-start">
      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
      <span className="text-gray-700">{feature}</span>
    </li>
  );
};

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, features, highlight }) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border ${highlight ? "border-red-600" : "border-gray-100"} feature-card relative`}>
      {highlight && (
        <Badge className="absolute top-3 right-3 bg-red-600 text-white font-medium">
          <Star className="h-3 w-3 mr-1" /> Más solicitado
        </Badge>
      )}
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mr-4 text-red-600">
          {icon}
        </div>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <p className="text-gray-600 mb-6">{description}</p>
      <ul className="space-y-2 mb-6">
        {features.map((feature, i) => (
          <ServiceFeatureItem key={i} feature={feature} />
        ))}
      </ul>
      <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
        <Link to={`/tour/${title.toLowerCase().replace(/\s+/g, '-')}`} className="w-full">Ver detalles</Link>
      </Button>
    </div>
  );
};

// Componente destacado para el Tour de Zúrich
const ZurichTourHighlight: React.FC = () => {
  return (
    <div className="col-span-1 lg:col-span-3 bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div className="h-64 lg:h-auto overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95" 
            alt="Vista panorámica de Zúrich con el lago y los Alpes" 
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="p-6 lg:col-span-2">
          <div className="flex justify-between items-start mb-4">
            <div>
              <Badge className="bg-red-100 text-red-800 mb-2">Tour más solicitado</Badge>
              <h2 className="text-2xl font-bold text-gray-900">Tour de Zúrich</h2>
            </div>
            <div className="text-right">
              <div className="text-gray-500 line-through">CHF 195.00</div>
              <div className="text-2xl font-bold text-red-600">CHF 170.00</div>
              <div className="text-sm text-gray-500">por persona (en grupo)</div>
            </div>
          </div>
          
          <p className="text-gray-700 mb-4">
            Descubre la belleza de Zúrich y sus alrededores en este tour completo que combina la majestuosidad de las 
            Cascadas del Rin, el encanto del casco histórico de Zúrich y la dulce experiencia en la fábrica de chocolate Lindt. 
            Una jornada perfecta para conocer lo mejor de la ciudad en un solo día.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-5">
            <div className="flex items-center text-sm text-gray-700">
              <Clock className="h-4 w-4 text-red-600 mr-2" />
              <span>7 horas</span>
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <MapPin className="h-4 w-4 text-red-600 mr-2" />
              <span>Zúrich y alrededores</span>
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <CreditCard className="h-4 w-4 text-red-600 mr-2" />
              <span>Impuestos incluidos</span>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-2">
              <h4 className="font-medium">Tour Grupal</h4>
              <div className="flex items-baseline">
                <span className="text-lg font-bold">CHF 170</span>
                <span className="ml-1 text-sm text-gray-500 line-through">CHF 195</span>
              </div>
              <p className="text-xs text-gray-600">Grupos máx. 7 personas</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Tour Privado</h4>
              <div className="flex items-baseline">
                <span className="text-lg font-bold">CHF 750</span>
                <span className="ml-1 text-sm text-gray-500 line-through">CHF 850</span>
              </div>
              <p className="text-xs text-gray-600">Exclusivo para tu grupo</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Privado + Fotos</h4>
              <div className="flex items-baseline">
                <span className="text-lg font-bold">CHF 1,050</span>
                <span className="ml-1 text-sm text-gray-500 line-through">CHF 1,200</span>
              </div>
              <p className="text-xs text-gray-600">Incluye sesión fotográfica</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Link to="/tour/tour-de-zurich" className="w-full">Ver detalles completos</Link>
            </Button>
            <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
              <Link to="/contacto" className="w-full">Reservar ahora</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ServicesCardGrid: React.FC = () => {
  const services = [
    {
      icon: <Mountain className="h-10 w-10" />,
      title: "Tour de Zúrich",
      description: "Descubre la vibrante ciudad de Zúrich con nuestros recorridos guiados. Conoce la historia y la cultura de la ciudad mientras visitas las impresionantes Cascadas del Rin y la fábrica de chocolate Lindt.",
      features: [
        "Visita a las Cascadas del Rin",
        "Recorrido por el casco antiguo de Zúrich",
        "Visita a la fábrica de chocolate Lindt",
        "Guía bilingüe (español e inglés)"
      ],
      highlight: true
    },
    {
      icon: <MapPin className="h-10 w-10" />,
      title: "Tour de los Alpes Suizos",
      description: "Explora la majestuosidad de los Alpes suizos y sumérgete en paisajes de ensueño. Te llevaremos a los lugares más emblemáticos de esta región como Grindelwald y Lauterbrunnen.",
      features: [
        "Visitas a Grindelwald y Lauterbrunnen",
        "Experiencias en la naturaleza alpina",
        "Recorridos panorámicos",
        "Actividades de montaña"
      ]
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: "Tour de Appenzell",
      description: "Vive la auténtica Suiza rural en nuestro tour por Appenzell. Sumérgete en sus encantadores pueblos y descubre tradiciones centenarias en un entorno natural privilegiado.",
      features: [
        "Degustación de quesos locales",
        "Visita a fábricas de chocolate",
        "Cervezas artesanales",
        "Inmersión cultural suiza"
      ]
    },
    {
      icon: <Camera className="h-10 w-10" />,
      title: "Sesiones Fotográficas",
      description: "Captura los momentos más especiales de tu viaje con nuestras sesiones fotográficas profesionales, tanto en Zúrich como durante cualquiera de nuestros tours.",
      features: [
        "Fotógrafos profesionales",
        "Localizaciones icónicas",
        "Edición profesional incluida",
        "Entrega digital de alta calidad"
      ]
    },
    {
      icon: <Car className="h-10 w-10" />,
      title: "Servicios de Traslados",
      description: "Ofrecemos servicios de traslado cómodos y confiables con nuestra moderna flota de vehículos Mercedes Benz para una estancia perfecta en Suiza.",
      features: [
        "Traslado al alojamiento",
        "Traslado al aeropuerto",
        "Traslado entre ciudades",
        "Servicio puntual y confortable"
      ]
    },
    {
      icon: <HeartHandshake className="h-10 w-10" />,
      title: "Tours Personalizados",
      description: "Diseñamos experiencias a medida según tus preferencias y necesidades específicas para crear un viaje verdaderamente único en Suiza.",
      features: [
        "Itinerarios personalizados",
        "Atención multilingüe",
        "Flexibilidad en duración y destinos",
        "Experiencias exclusivas"
      ]
    }
  ];

  return (
    <>
      <ZurichTourHighlight />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
            features={service.features}
            highlight={service.highlight}
          />
        ))}
      </div>
    </>
  );
};

export default ServicesCardGrid;
