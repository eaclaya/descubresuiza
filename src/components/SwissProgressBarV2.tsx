
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronUp, Home } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface SwissProgressBarV2Props {
  showHome?: boolean;
  showScrollTop?: boolean;
  className?: string;
  position?: "top" | "bottom";
}

export const SwissProgressBarV2 = ({ 
  showHome = true, 
  showScrollTop = true,
  className, 
  position = "top" 
}: SwissProgressBarV2Props) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const [showButtons, setShowButtons] = useState(false);
  const location = useLocation();
  
  // Control buttons visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowButtons(window.scrollY > 300);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const isHomePage = location.pathname === "/";

  return (
    <div className={className}>
      {/* Progress bar */}
      <motion.div 
        className="fixed left-0 right-0 h-1 bg-red-600 origin-left z-50"
        style={{ 
          scaleX,
          top: position === "top" ? 0 : "auto",
          bottom: position === "bottom" ? 0 : "auto",
        }}
      />
      
      {/* Buttons group */}
      {(showHome || showScrollTop) && showButtons && (
        <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
          {/* Home button */}
          {showHome && !isHomePage && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link 
                    to="/"
                    className="flex items-center justify-center p-3 rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                    aria-label="Ir a inicio"
                  >
                    <Home className="h-5 w-5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="left">
                  <p>Ir a inicio</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
          
          {/* Scroll to top button with Swiss cross */}
          {showScrollTop && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    onClick={scrollToTop}
                    className="p-3 rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors relative"
                    aria-label="Volver arriba"
                  >
                    <ChevronUp className="h-5 w-5" />
                    
                    {/* Swiss cross in the button */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="bg-white h-2.5 w-2.5 rounded-sm relative">
                        <div className="absolute bg-red-600 h-0.5 w-1.5 top-1 left-1/2 transform -translate-x-1/2"></div>
                        <div className="absolute bg-red-600 h-1.5 w-0.5 top-1/2 left-1 transform -translate-y-1/2"></div>
                      </div>
                    </div>
                    
                    {/* Circular progress indicator */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle
                        className="text-white/20"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="transparent"
                        r="15"
                        cx="20"
                        cy="20"
                      />
                      <motion.circle
                        className="text-white"
                        strokeWidth="2"
                        stroke="currentColor"
                        fill="transparent"
                        r="15"
                        cx="20"
                        cy="20"
                        style={{
                          pathLength: scrollYProgress
                        }}
                      />
                    </svg>
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="left">
                  <p>Volver arriba</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      )}
    </div>
  );
};

export default SwissProgressBarV2;
