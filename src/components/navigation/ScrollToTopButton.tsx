
import { ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ScrollToTopButtonProps = {
  show: boolean;
  scrollProgress: number;
  onClick: () => void;
};

export function ScrollToTopButton({ show, scrollProgress, onClick }: ScrollToTopButtonProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.8 }} 
          animate={{ opacity: 1, y: 0, scale: 1 }} 
          exit={{ opacity: 0, y: 20, scale: 0.8 }} 
          transition={{ duration: 0.3 }} 
          className="fixed bottom-6 right-6 z-30"
        >
          <div className="relative w-12 h-12">
            <svg 
              className="w-12 h-12 absolute transform -rotate-90" 
              viewBox="0 0 36 36"
            >
              <circle 
                className="stroke-current text-gray-300" 
                strokeWidth="2" 
                fill="transparent" 
                r="16" 
                cx="18" 
                cy="18"
              />
              <circle 
                className="stroke-current text-red-500" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeDasharray={`${scrollProgress}, 100`} 
                fill="transparent" 
                r="16" 
                cx="18" 
                cy="18"
              />
            </svg>
            <motion.button
              className="absolute inset-1 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full shadow-xl hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-red-500 flex items-center justify-center transition-all duration-300"
              onClick={onClick}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronUp size={20} />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
