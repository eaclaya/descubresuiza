
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronUp } from "lucide-react";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  // Estado para controlar la visibilidad del botón de subir arriba
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  useEffect(() => {
    // Desplazar la vista hacia arriba cuando cambia la ruta
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // Cambiado de 'smooth' a 'instant' para un reinicio más inmediato
    });
    
    // Actualizar conteo del carrito en el componente Header
    const event = new Event('cartUpdated');
    window.dispatchEvent(event);
    
    // Función para controlar la visibilidad del botón
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Comprobar estado inicial
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      {/* Botón de volver arriba con Cruz Suiza e indicador de progreso circular */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-red-600 text-white shadow-lg z-40 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          aria-label="Volver arriba"
        >
          <ChevronUp className="h-6 w-6" />
          
          {/* Cruz suiza en el centro del botón */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white h-3 w-3 rounded-sm relative">
              <div className="absolute bg-red-600 h-1 w-1/2 top-1 left-1/2 transform -translate-x-1/2"></div>
              <div className="absolute bg-red-600 h-1/2 w-1 top-1/2 left-1 transform -translate-y-1/2"></div>
            </div>
          </div>
          
          {/* Indicador de progreso circular */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              className="text-white/20"
              strokeWidth="2"
              stroke="currentColor"
              fill="transparent"
              r="18"
              cx="24"
              cy="24"
            />
            <motion.circle
              className="text-white"
              strokeWidth="2"
              stroke="currentColor"
              fill="transparent"
              r="18"
              cx="24"
              cy="24"
              style={{
                pathLength: scrollYProgress
              }}
            />
          </svg>
        </motion.button>
      )}
    </>
  );
};

export default ScrollToTop;
