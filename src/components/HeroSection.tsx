
import { useState, useEffect, useRef } from "react";
import { ChevronRight, ChevronDown, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const [backgroundIndex, setBackgroundIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  const backgrounds = [
    {
      image: "/lovable-uploads/2a52fe51-2b07-4f7e-b219-05df2bf34fca.png",
      title: "Mirador en los Alpes Suizos",
      subtitle: "Experiencias únicas sobre las nubes"
    },
    {
      image: "/lovable-uploads/3fc61a71-1403-4ff6-896b-71667f9a9b89.png",
      title: "Descubre Zúrich",
      subtitle: "Historia, cultura y belleza junto al río Limmat"
    },
    {
      image: "/lovable-uploads/2eca5d62-53c7-47ea-a14a-04cca3059383.png",
      title: "Valles alpinos y cascadas",
      subtitle: "Naturaleza en su máximo esplendor"
    }
  ];

  const startAutoplay = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
    
    // Establecer intervalo de 3 segundos para el cambio automático
    autoplayTimerRef.current = setInterval(() => {
      if (!isVideoPlaying) {
        setBackgroundIndex((prevIndex) => (prevIndex + 1) % backgrounds.length);
      }
    }, 3000); // 3 segundos
  };

  useEffect(() => {
    startAutoplay();
    
    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
      }
    };
  }, [isVideoPlaying]);

  const handleLearnMore = () => {
    const featuresSection = document.getElementById("features");
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePrevSlide = () => {
    setBackgroundIndex((prevIndex) => 
      prevIndex === 0 ? backgrounds.length - 1 : prevIndex - 1
    );
    startAutoplay(); // Reinicia el temporizador después de la navegación manual
  };

  const handleNextSlide = () => {
    setBackgroundIndex((prevIndex) => 
      (prevIndex + 1) % backgrounds.length
    );
    startAutoplay(); // Reinicia el temporizador después de la navegación manual
  };

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
  };

  const handleCloseVideo = () => {
    setIsVideoPlaying(false);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Images */}
      {backgrounds.map((bg, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            backgroundIndex === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-black/30 z-10"></div>
          <img
            src={bg.image}
            alt={bg.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={backgroundIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4"
            >
              Más de 15 años de experiencia
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg"
            >
              {backgrounds[backgroundIndex].title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-md"
            >
              {backgrounds[backgroundIndex].subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                asChild
                className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-6 text-lg font-semibold"
              >
                <Link to="/tours">
                  Reserva tu Tour <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                onClick={handleLearnMore}
                className="bg-transparent hover:bg-white/10 text-white border-white rounded-full px-8 py-6 text-lg font-semibold"
              >
                Descubre más <ChevronDown className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controles de navegación del slider */}
      <div className="absolute z-20 bottom-20 left-0 right-0 flex justify-center items-center gap-4">
        <button 
          onClick={handlePrevSlide}
          className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
          aria-label="Imagen anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        
        <div className="flex gap-2">
          {backgrounds.map((_, index) => (
            <button 
              key={index}
              onClick={() => {
                setBackgroundIndex(index);
                startAutoplay();
              }}
              className={`w-3 h-3 rounded-full transition-colors ${
                backgroundIndex === index ? "bg-white" : "bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Ir a la diapositiva ${index + 1}`}
            />
          ))}
        </div>
        
        <button 
          onClick={handleNextSlide}
          className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
          aria-label="Imagen siguiente"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-5xl aspect-video bg-black"
            >
              <button
                onClick={handleCloseVideo}
                className="absolute -top-12 right-0 text-white hover:text-red-500"
              >
                Cerrar video
              </button>
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/linYDTyIPnI?autoplay=1"
                title="Suiza Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center"
        >
          <a 
            href="#features"
            onClick={(e) => {
              e.preventDefault();
              handleLearnMore();
            }}
            className="flex flex-col items-center text-white hover:text-white/80 transition-colors"
          >
            <span className="text-sm mb-2">Descubre más</span>
            <ChevronDown className="h-6 w-6" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
