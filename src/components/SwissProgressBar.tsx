
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

interface SwissProgressBarProps {
  className?: string;
}

export const SwissProgressBar = ({ className }: SwissProgressBarProps) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Control scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      <div className={`fixed top-16 md:top-16 left-0 right-0 z-50 ${className}`}>
        <div className="h-1 w-full bg-gray-200 relative">
          <motion.div
            className="h-full bg-red-600 origin-left"
            style={{ scaleX }}
          />
          {/* Cruz suiza en el centro */}
          <motion.div 
            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4"
            style={{ x: "-50%", scaleX }}
          >
            <div className="bg-white h-3 w-3 rounded-sm relative">
              <div className="absolute bg-red-600 h-1 w-1/2 top-1 left-1/2 transform -translate-x-1/2"></div>
              <div className="absolute bg-red-600 h-1/2 w-1 top-1/2 left-1 transform -translate-y-1/2"></div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Botón de volver arriba con indicador de progreso circular */}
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

export default SwissProgressBar;
