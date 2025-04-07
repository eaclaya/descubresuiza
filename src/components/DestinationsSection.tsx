
import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const destinations = [
  {
    id: 1,
    name: "Zúrich",
    image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "La mayor ciudad de Suiza, combina un vibrante entorno urbano con hermosos paisajes naturales.",
    link: "/tours/zurich"
  },
  {
    id: 2,
    name: "Los Alpes Suizos",
    image: "https://images.unsplash.com/photo-1531210483974-4f8c1f33fd35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Majestuosas montañas con picos nevados, glaciares y vistas panorámicas impresionantes.",
    link: "/tours/alpes"
  },
  {
    id: 3,
    name: "Interlaken",
    image: "https://images.unsplash.com/photo-1520681279154-51b3fb4ea0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Ciudad turística ubicada entre los lagos Thun y Brienz, puerta de entrada a las montañas.",
    link: "/experiencias/lagos"
  },
  {
    id: 4,
    name: "Lucerna",
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Pintoresca ciudad con el famoso Puente de la Capilla y rodeada por el lago de los Cuatro Cantones.",
    link: "/experiencias"
  },
  {
    id: 5,
    name: "Grindelwald",
    image: "https://images.unsplash.com/photo-1531973486364-58a703d5734c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Aldea alpina con vistas impresionantes al glaciar y la cara norte del Eiger.",
    link: "/experiencias"
  },
  {
    id: 6,
    name: "Berna",
    image: "https://images.unsplash.com/photo-1576878176876-517cdb8006ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "La capital de Suiza con su hermoso casco antiguo, declarado Patrimonio de la Humanidad.",
    link: "/experiencias"
  },
  {
    id: 7,
    name: "Lausana",
    image: "https://images.unsplash.com/photo-1582005450386-52b25f82d9bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Ciudad olímpica a orillas del Lago Lemán, sede del Comité Olímpico Internacional.",
    link: "/experiencias"
  },
  {
    id: 8,
    name: "Zermatt",
    image: "https://images.unsplash.com/photo-1565108140427-f2dec7ee78c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Famoso pueblo alpino al pie del Matterhorn, conocido por sus estaciones de esquí.",
    link: "/experiencias"
  }
];

const DestinationsSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(destinations.length / itemsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const paginatedDestinations = destinations.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section className="py-20 bg-white">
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
            {paginatedDestinations.map((destination) => (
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
                      src={destination.image}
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
            <Link to="/experiencias">
              Ver todos los destinos <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
