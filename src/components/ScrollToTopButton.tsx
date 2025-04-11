
import React, { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { motion, useScroll } from "framer-motion";

const ScrollToTopButton = () => {
  const [showButton, setShowButton] = useState(false);
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange(value => {
      setProgress(value);
      setShowButton(value > 0.05); // Show after 5% of scroll
    });
    
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <motion.div 
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: showButton ? 1 : 0, y: showButton ? 0 : 20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative w-12 h-12">
        {/* Progress circle */}
        <svg className="w-12 h-12 absolute" viewBox="0 0 36 36">
          <circle 
            className="stroke-current text-gray-200" 
            strokeWidth="3" 
            fill="transparent" 
            r="16" 
            cx="18" 
            cy="18" 
          />
          <circle 
            className="stroke-current text-red-600" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeDasharray={`${progress * 100}, 100`} 
            fill="transparent" 
            r="16" 
            cx="18" 
            cy="18" 
            transform="rotate(-90 18 18)"
          />
        </svg>
        
        {/* Button */}
        <button
          onClick={scrollToTop}
          aria-label="Volver arriba"
          className="absolute inset-0 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 flex items-center justify-center"
        >
          <ChevronUp size={20} />
        </button>
      </div>
    </motion.div>
  );
};

export default ScrollToTopButton;
