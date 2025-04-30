
import { useState, useEffect, useRef, FormEvent } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface SearchBarProps {
  isOpen: boolean;
  onClose?: () => void;
}

const SearchBar = ({ isOpen, onClose }: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Datos de ejemplo para sugerencias
  const searchData = [
    "Tour de Zúrich",
    "Alpes Suizos",
    "Appenzell",
    "Tours Combinados",
    "Tour Personalizado",
    "Traslados",
    "Lagos Cristalinos",
    "Trenes Panorámicos",
    "Paisajes Alpinos",
    "Gastronomía Local",
    "Excursiones en Berna",
    "Viajes Grupales",
    "Traslados Aeropuerto",
  ];

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/busqueda?q=${encodeURIComponent(query)}`);
      setQuery("");
      setSuggestions([]);
      if (onClose) onClose();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    if (value.length > 2) {
      const filtered = searchData.filter(item => 
        item.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const selectSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    setSuggestions([]);
    navigate(`/busqueda?q=${encodeURIComponent(suggestion)}`);
    if (onClose) onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="border-t border-gray-200 py-4 bg-white shadow-md w-full left-0 right-0"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSearch} className="relative">
          <input 
            ref={inputRef}
            type="text" 
            value={query}
            onChange={handleInputChange}
            placeholder="Buscar destinos, tours, actividades..." 
            className="w-full px-4 py-3 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent shadow-sm" 
            aria-label="Buscar en el sitio" 
          />
          <div className="absolute right-3 top-3 flex items-center">
            {query && (
              <button 
                type="button"
                onClick={() => setQuery("")}
                className="p-1 mr-1 text-gray-400 hover:text-gray-600"
                aria-label="Limpiar búsqueda"
              >
                <X className="h-5 w-5" />
              </button>
            )}
            <button
              type="submit"
              className="p-1 text-red-600 hover:text-red-700"
              aria-label="Buscar"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
          
          {/* Sugerencias de búsqueda */}
          {suggestions.length > 0 && (
            <div className="absolute z-50 mt-1 w-full bg-white rounded-lg border border-gray-200 shadow-lg">
              <ul>
                {suggestions.map((suggestion, index) => (
                  <li key={index}>
                    <button
                      type="button"
                      onClick={() => selectSuggestion(suggestion)}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-600"
                    >
                      {suggestion}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>
        
        {/* Búsquedas populares */}
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-sm text-gray-500">Búsquedas populares:</span>
          {["Alpes Suizos", "Zúrich", "Traslados", "Tour Personalizado"].map((term, index) => (
            <button
              key={index}
              onClick={() => selectSuggestion(term)}
              className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-700 hover:text-red-600 transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SearchBar;
