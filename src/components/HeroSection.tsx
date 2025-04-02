
import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    title: "Explore los Alpes Suizos",
    subtitle: "Descubre paisajes impresionantes y experiencias únicas",
    buttonText: "Reservar ahora",
    buttonLink: "/tours"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1535189043414-47a3c49a0bed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1769&q=80",
    title: "Visita Zermatt y el Matterhorn",
    subtitle: "Tours privados con vistas increíbles",
    buttonText: "Ver detalles",
    buttonLink: "/tours"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    title: "Explora Lucerna",
    subtitle: "La combinación perfecta de historia y belleza natural",
    buttonText: "Explorar",
    buttonLink: "/tours"
  }
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuresRef = useRef<HTMLDivElement>(null);
  
  // Cambiar de slide cada 3 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);
    
    return () => clearInterval(timer);
  }, []);
  
  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };
  
  const goToNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };
  
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleScrollToFeatures = () => {
    if (featuresRef.current) {
      featuresRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Si por alguna razón no encuentra el ref, intentamos buscar el elemento por ID o clase
      const featuresSection = document.querySelector('#features-section') || 
                             document.querySelector('.features-section');
      
      if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  
  return (
    <>
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            {slides.map((slide, index) => (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={index === currentSlide ? { opacity: 1 } : { opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className={`absolute inset-0 ${index === currentSlide ? "z-10" : "z-0"}`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20" />
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="object-cover w-full h-full"
                />
                
                <div className="relative z-20 h-full flex items-center">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="max-w-xl text-white"
                    >
                      <h1 className="text-4xl md:text-5xl font-bold mb-4">{slide.title}</h1>
                      <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
                      <div className="flex flex-wrap gap-4">
                        <Button 
                          size="lg" 
                          className="bg-red-600 hover:bg-red-700 text-white"
                          asChild
                        >
                          <a href={slide.buttonLink}>{slide.buttonText}</a>
                        </Button>
                        <Button 
                          variant="outline" 
                          size="lg" 
                          className="text-white border-white hover:bg-white/20"
                          onClick={handleScrollToFeatures}
                        >
                          Descubre más
                        </Button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {/* Controles del slider */}
        <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center items-center space-x-4">
          <button 
            onClick={goToPrevious}
            className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
            aria-label="Slide anterior"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? "bg-red-600" : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Ir a slide ${index + 1}`}
                aria-current={index === currentSlide ? "true" : "false"}
              />
            ))}
          </div>
          
          <button 
            onClick={goToNext}
            className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors"
            aria-label="Siguiente slide"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
      
      {/* Este div se utilizará como referencia para el scroll */}
      <div id="features-section" className="features-section" ref={featuresRef}></div>
    </>
  );
};

export default HeroSection;
