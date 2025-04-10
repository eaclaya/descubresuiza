
import { ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ScrollToTopButtonProps {
  isVisible: boolean;
}

const ScrollToTopButton = ({ isVisible }: ScrollToTopButtonProps) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 bg-red-600 text-white p-3 rounded-full shadow-lg z-40 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          onClick={scrollToTop}
          aria-label="Volver arriba"
        >
          <ChevronUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton;
