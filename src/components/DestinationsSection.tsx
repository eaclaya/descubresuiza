
import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const destinations = [
  {
    id: 1,
    name: "Zúrich",
    image: "/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png",
    description: "La mayor ciudad de Suiza, combina un vibrante entorno urbano con hermosos paisajes naturales.",
    link: "/tours/zurich"
  }, 
  {
    id: 2,
    name: "Los Alpes Suizos",
    image: "/lovable-uploads/85053fe8-d5d8-4109-b48c-840fecca0f34.jpg",
    description: "Majestuosas montañas con picos nevados, glaciares y vistas panorámicas impresionantes.",
    link: "/tours/alpes"
  }, 
  {
    id: 3,
    name: "Appenzell",
    image: "/lovable-uploads/665625cc-29ac-4559-b2fc-c2db4d3965b2.jpg",
    description: "Región tradicional con arquitectura típica suiza, prados alpinos y fuerte cultura folclórica.",
    link: "/tours/appenzell"
  }, 
  {
    id: 4,
    name: "Lucerna",
    image: "/lovable-uploads/fa295da4-8ab2-408a-91a4-e948123a85ee.jpg",
    description: "Pintoresca ciudad con el famoso Puente de la Capilla y rodeada por el lago de los Cuatro Cantones.",
    link: "/tours/personalizado"
  }, 
  {
    id: 5,
    name: "Interlaken",
    image: "/lovable-uploads/d9708b91-cb21-475b-b4d9-676eb58e52aa.png",
    description: "Ciudad turística ubicada entre los lagos Thun y Brienz, puerta de entrada a las montañas.",
    link: "/tours/personalizado"
  }, 
  {
    id: 6,
    name: "Berna",
    image: "/lovable-uploads/3935ed0d-f0ba-41ac-82b9-012a5a336a12.jpg",
    description: "La capital de Suiza con su hermoso casco antiguo, declarado Patrimonio de la Humanidad.",
    link: "/tours/personalizado"
  }, 
  {
    id: 7,
    name: "Lago Lemán",
    image: "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
    description: "Espectacular lago entre Suiza y Francia con paisajes de viñedos y montañas nevadas de fondo.",
    link: "/tours/personalizado"
  }, 
  {
    id: 8,
    name: "Zermatt",
    image: "/lovable-uploads/64e16030-2365-4aeb-8935-0a58572a68db.jpg",
    description: "Famoso pueblo alpino al pie del Matterhorn, conocido por sus estaciones de esquí.",
    link: "/tours/personalizado"
  }
];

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
  
  const paginatedDestinations = destinations.slice(
    currentPage * itemsPerPage, 
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section className="bg-white py-[70px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            Explora Suiza
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Explora lo Mejor de Suiza
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Descubre los destinos más impresionantes que Suiza tiene para ofrecer, desde ciudades históricas hasta maravillas naturales en los Alpes.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginatedDestinations.map(destination => (
              <motion.div 
                key={destination.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="group"
              >
                <Link to={destination.link} className="block">
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10"></div>
                    <img 
                      src={`${destination.image}?v=${Date.now()}`} 
                      alt={destination.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                      <h3 className="text-xl font-bold text-white mb-1">{destination.name}</h3>
                      <p className="text-sm text-white/80 line-clamp-2">{destination.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center items-center mt-8 space-x-2">
            <button 
              onClick={prevPage} 
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors"
              aria-label="Destinos anteriores"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  currentPage === index ? "bg-red-600" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Página ${index + 1}`}
              />
            ))}
            
            <button 
              onClick={nextPage} 
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors"
              aria-label="Siguientes destinos"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild className="bg-red-600 hover:bg-red-700 text-white px-8 py-6">
            <Link to="/tours/personalizado">
              Diseña tu viaje personalizado <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
