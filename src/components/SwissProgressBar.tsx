
import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const SwissProgressBar = () => {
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
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1.5 bg-red-600 origin-left z-[100]"
      style={{ 
        scaleX,
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.3s ease"
      }}
      aria-hidden="true"
    />
  );
};

export default SwissProgressBar;
