
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, Mountain, Globe, MapPin, Camera, Car, HeartHandshake } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ServiceFeature {
  feature: string;
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  highlight?: boolean;
  linkTo: string;
  linkText: string;
}

const ServiceFeatureItem: React.FC<ServiceFeature> = ({ feature }) => {
  return (
    <li className="flex items-start">
      <Check className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
      <span className="text-gray-700">{feature}</span>
    </li>
  );
};

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, features, highlight, linkTo, linkText }) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border ${highlight ? "border-red-600" : "border-gray-100"} feature-card relative`}>
      {highlight && (
        <Badge className="absolute top-3 right-3 bg-red-600 text-white font-medium">
          <span className="text-white">★</span> Más solicitado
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
        <Link to={linkTo} className="w-full">{linkText}</Link>
      </Button>
    </div>
  );
};

const ServicesCardGrid: React.FC = () => {
  const services = [
    {
      icon: <MapPin className="h-10 w-10" />,
      title: "Tour de los Alpes Suizos",
      description: "Explora la majestuosidad de los Alpes suizos y sumérgete en paisajes de ensueño. Te llevaremos a los lugares más emblemáticos de esta región como Grindelwald y Lauterbrunnen.",
      features: [
        "Visitas a Grindelwald y Lauterbrunnen",
        "Experiencias en la naturaleza alpina",
        "Recorridos panorámicos",
        "Actividades de montaña"
      ],
      highlight: true,
      linkTo: "/tours/alpes",
      linkText: "Ver detalles del tour"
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
      ],
      linkTo: "/tours/appenzell",
      linkText: "Ver detalles del tour"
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
      ],
      linkTo: "/servicios/fotografias",
      linkText: "Reservar sesión"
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
      ],
      linkTo: "/servicios/traslados",
      linkText: "Reservar traslado"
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
      ],
      linkTo: "/tours/personalizado",
      linkText: "Personalizar mi tour"
    },
    {
      icon: <Mountain className="h-10 w-10" />,
      title: "Experiencias en la Montaña",
      description: "Disfruta de actividades en las majestuosas montañas suizas, desde senderismo y escalada hasta deportes de invierno y excursiones panorámicas.",
      features: [
        "Rutas de senderismo",
        "Deportes de invierno",
        "Vistas panorámicas",
        "Guías expertos en montaña"
      ],
      linkTo: "/experiencias",
      linkText: "Ver experiencias"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          icon={service.icon}
          title={service.title}
          description={service.description}
          features={service.features}
          highlight={service.highlight}
          linkTo={service.linkTo}
          linkText={service.linkText}
        />
      ))}
    </div>
  );
};

export default ServicesCardGrid;
