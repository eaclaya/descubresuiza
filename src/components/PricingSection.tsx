import { Button } from "@/components/ui/button";
import { Check, Calendar, Clock, MapPin, Users, Mail, Wand } from "lucide-react";
import { Link } from "react-router-dom";
const PricingSection = () => {
  const tours = [{
    name: "Suiza Esencial",
    price: "1,299",
    duration: "7 días",
    destinations: ["Zúrich", "Lucerna", "Interlaken", "Berna"],
    startDates: ["15 Ene", "12 Feb", "10 Mar", "5 Abr", "20 May"],
    features: ["Visita a Zúrich y Lucerna", "Excursión a los Alpes", "Paseo en barco por el lago", "Guía en español", "Alojamiento 3 estrellas", "Desayunos incluidos", "Transporte en tren panorámico"],
    groupSize: "Max. 16 personas",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    name: "Suiza Panorámica",
    price: "1,899",
    duration: "10 días",
    destinations: ["Zúrich", "Lucerna", "Interlaken", "Zermatt", "Montreux", "Ginebra"],
    startDates: ["5 Ene", "2 Feb", "1 Mar", "15 Abr", "10 May", "5 Jun"],
    features: ["Tren panorámico Glacier Express", "Visita a 6 ciudades principales", "Excursión al Matterhorn", "Guía en español", "Alojamiento 4 estrellas", "Desayunos y 3 cenas incluidos", "Transporte en tren y autobús privado", "Crucero por el Lago Lemán"],
    groupSize: "Max. 12 personas",
    isPopular: true,
    discount: "15% descuento",
    image: "https://images.unsplash.com/photo-1637771241419-feaa0347d394?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    name: "Gran Tour Suizo",
    price: "2,499",
    duration: "14 días",
    destinations: ["Zúrich", "Basilea", "Berna", "Lucerna", "Interlaken", "Zermatt", "Lugano", "St. Moritz", "Davos", "Ginebra"],
    startDates: ["10 Ene", "7 Feb", "7 Mar", "4 Abr", "2 May", "6 Jun"],
    features: ["Recorrido completo del país", "Experiencia gastronómica", "Actividades de aventura", "Guía en español", "Alojamiento 4-5 estrellas", "Pensión completa", "Traslados en trenes panorámicos", "Teleféricos y atracciones incluidas", "Crucero privado en el lago de Lucerna"],
    groupSize: "Max. 10 personas",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }, {
    name: "Tour a Medida",
    customTour: true,
    duration: "Personalizable",
    destinations: ["A tu elección"],
    features: ["Itinerario 100% personalizado", "Destinos a tu elección", "Duración flexible", "Actividades según tus intereses", "Guía privado en tu idioma", "Transporte exclusivo", "Experiencias únicas", "Asistencia 24/7"],
    groupSize: "A tu elección",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }];
  return;
};
export default PricingSection;