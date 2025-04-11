
import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface SwissProgressBarProps {
  showInHeader?: boolean;
  className?: string;
}

// Ajustamos el componente para permitir decidir si se muestra o no
const SwissProgressBar = ({ showInHeader = false, className }: SwissProgressBarProps) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 20) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Si no se debe mostrar en el header, devolvemos null
  if (!showInHeader) {
    return null;
  }

  return (
    <motion.div
      className={`fixed top-0 left-0 right-0 h-1 bg-red-600 origin-left z-[100] ${className || ""}`}
      style={{ 
        scaleX,
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.3s ease"
      }}
    />
  );
};

export default SwissProgressBar;
