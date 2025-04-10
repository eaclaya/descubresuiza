import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const destinations = [{
  id: 1,
  name: "Zúrich",
  image: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
  description: "La mayor ciudad de Suiza, combina un vibrante entorno urbano con hermosos paisajes naturales.",
  link: "/tours/zurich"
}, {
  id: 2,
  name: "Los Alpes Suizos",
  image: "/lovable-uploads/60130944-7953-4dc1-b8bb-d0a6e7719167.png",
  description: "Majestuosas montañas con picos nevados, glaciares y vistas panorámicas impresionantes.",
  link: "/tours/alpes"
}, {
  id: 3,
  name: "Appenzell",
  image: "/lovable-uploads/1522bdba-5058-4cda-871f-7bec860d21fa.png",
  description: "Una de las regiones más tradicionales de Suiza, famosa por su cultura, quesos y paisajes idílicos.",
  link: "/tours/appenzell"
}, {
  id: 4,
  name: "Pack Promocional",
  image: "/lovable-uploads/Lauterbrunnen4.jpg",
  description: "Disfruta de tres tours en uno y ahorra un 20% sobre el precio individual.",
  link: "/tours/pack"
}, {
  id: 5,
  name: "Tour Personalizado",
  image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  description: "Crea tu propio itinerario a medida según tus preferencias y tiempo disponible.",
  link: "/tours/personalizado"
}];

const DestinationsSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(destinations.length / itemsPerPage);
  const nextPage = () => {
    setCurrentPage(prev => prev === totalPages - 1 ? 0 : prev + 1);
  };
  const prevPage = () => {
    setCurrentPage(prev => prev === 0 ? totalPages - 1 : prev - 1);
  };
  const paginatedDestinations = destinations.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);
  return <section className="bg-white py-[70px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            Explora Suiza
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Descubre Nuestros Tours
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explora los destinos más impresionantes de Suiza con nuestros tours diseñados para ofrecerte una experiencia inolvidable.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginatedDestinations.map(destination => <motion.div key={destination.id} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5
          }} className="group">
                <Link to={destination.link} className="block">
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10"></div>
                    <img src={destination.image} alt={destination.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                      <h3 className="text-xl font-bold text-white mb-1">{destination.name}</h3>
                      <p className="text-sm text-white/80 line-clamp-2">{destination.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>)}
          </div>

          <div className="flex justify-center items-center mt-8 space-x-2">
            <button onClick={prevPage} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors" aria-label="Destinos anteriores">
              <ChevronLeft className="h-5 w-5" />
            </button>

            {Array.from({
            length: totalPages
          }).map((_, index) => <button key={index} onClick={() => setCurrentPage(index)} className={`w-2.5 h-2.5 rounded-full transition-colors ${currentPage === index ? "bg-red-600" : "bg-gray-300 hover:bg-gray-400"}`} aria-label={`Página ${index + 1}`} />)}

            <button onClick={nextPage} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors" aria-label="Siguientes destinos">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild className="bg-red-600 hover:bg-red-700 text-white px-8 py-6">
            <Link to="/experiencias">
              Ver todos los destinos <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>;
};

export default DestinationsSection;
