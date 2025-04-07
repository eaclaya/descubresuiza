
import React from "react";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchBarProps {
  isOpen: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ isOpen }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="border-t border-gray-100 py-3 bg-white"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Buscar destinos, tours, actividades..." 
                className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent" 
                aria-label="Buscar en el sitio" 
              />
              <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchBar;
