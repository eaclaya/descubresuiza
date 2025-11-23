
import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const DestinationsSection = () => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4;
  
  const destinations = [
    {
      id: 1,
      name: t('destinations.zurich.name'),
      image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: t('destinations.zurich.description'),
      link: "/tours/zurich"
    },
    {
      id: 2,
      name: t('destinations.alps.name'),
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/49602c0e-ff64-4619-972a-b95864e1ae19.png",
      description: t('destinations.alps.description'),
      link: "/tours/alpes"
    },
    {
      id: 3,
      name: t('destinations.interlaken.name'),
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/221b27b7-d736-4f11-9425-109fce9391ff.png",
      description: t('destinations.interlaken.description'),
      link: "/tours/personalizado"
    },
    {
      id: 4,
      name: t('destinations.lucerne.name'),
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/8e081e22-9636-4136-8172-703fc79b9b48.png",
      description: t('destinations.lucerne.description'),
      link: "/tours/personalizado"
    },
    {
      id: 5,
      name: t('destinations.grindelwald.name'),
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/bc26a535-21fb-4932-b466-6c6c02c3f0d9.png",
      description: t('destinations.grindelwald.description'),
      link: "/tours/personalizado"
    },
    {
      id: 6,
      name: t('destinations.bern.name'),
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b973532c-c1ca-4f8b-930c-0ccda7c26c59.png",
      description: t('destinations.bern.description'),
      link: "/tours/personalizado"
    },
    {
      id: 7,
      name: t('destinations.lausanne.name'),
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/de7ad7f8-0ca6-457f-b085-ff3ac124b117.png",
      description: t('destinations.lausanne.description'),
      link: "/tours/personalizado"
    },
    {
      id: 8,
      name: t('destinations.zermatt.name'),
      image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/e007e3e6-e530-4d83-9181-5dc0ec89a7ba.png",
      description: t('destinations.zermatt.description'),
      link: "/tours/personalizado"
    }
  ];

  const totalPages = Math.ceil(destinations.length / itemsPerPage);

  const nextPage = () => {
    setCurrentPage(prev => prev === totalPages - 1 ? 0 : prev + 1);
  };

  const prevPage = () => {
    setCurrentPage(prev => prev === 0 ? totalPages - 1 : prev - 1);
  };

  const paginatedDestinations = destinations.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  return (
    <section className="bg-white py-[70px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
            {t('destinations.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {t('destinations.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('destinations.description')}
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
                    <img 
                      src={destination.image} 
                      alt={destination.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10"></div>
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
            <button onClick={prevPage} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors" aria-label={t('destinations.prevButton')}>
              <ChevronLeft className="h-5 w-5" />
            </button>

            {Array.from({
              length: totalPages
            }).map((_, index) => <button key={index} onClick={() => setCurrentPage(index)} className={`w-2.5 h-2.5 rounded-full transition-colors ${currentPage === index ? "bg-red-600" : "bg-gray-300 hover:bg-gray-400"}`} aria-label={`${t('destinations.pageLabel')} ${index + 1}`} />)}

            <button onClick={nextPage} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors" aria-label={t('destinations.nextButton')}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild className="bg-red-600 hover:bg-red-700 text-white px-8 py-6">
            <Link to="/experiencias">
              {t('destinations.viewAll')} <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
