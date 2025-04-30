
import { useState, useEffect, useRef, FormEvent } from "react";
import { motion } from "framer-motion";
import { Search, X, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

interface SearchBarProps {
  isOpen: boolean;
  onClose?: () => void;
}

interface TourResult {
  id: string;
  title: string;
  type?: string;
}

const SearchBar = ({ isOpen, onClose }: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<TourResult[]>([]);
  const [popularSearches] = useState<string[]>([
    "Alpes Suizos", 
    "Zúrich", 
    "Traslados", 
    "Tour Personalizado"
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const searchTours = async () => {
      if (query.length > 2) {
        setIsLoading(true);
        try {
          // Buscar tours que coincidan con la consulta
          const { data, error } = await supabase
            .from('tours')
            .select('id, title, type')
            .ilike('title', `%${query}%`)
            .limit(5);

          if (error) {
            console.error("Error buscando tours:", error);
            return;
          }

          setSuggestions(data || []);
        } catch (err) {
          console.error("Error al buscar:", err);
        } finally {
          setIsLoading(false);
        }
      } else {
        setSuggestions([]);
      }
    };

    const timeoutId = setTimeout(() => {
      searchTours();
    }, 300);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [query]);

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
    setQuery(e.target.value);
  };

  const selectSuggestion = (suggestion: TourResult | string) => {
    if (typeof suggestion === 'string') {
      navigate(`/busqueda?q=${encodeURIComponent(suggestion)}`);
    } else {
      // Si es un tour específico, dirigir a su página
      if (suggestion.type === 'zurich') {
        navigate(`/tours/zurich`);
      } else if (suggestion.type === 'alpes') {
        navigate(`/tours/alpes`);
      } else if (suggestion.type === 'appenzell') {
        navigate(`/tours/appenzell`);
      } else {
        navigate(`/busqueda?q=${encodeURIComponent(suggestion.title)}`);
      }
    }
    
    setQuery("");
    setSuggestions([]);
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
            {isLoading && (
              <Loader2 className="h-5 w-5 text-gray-400 animate-spin mr-1" />
            )}
            {query && !isLoading && (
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
                  <li key={suggestion.id}>
                    <button
                      type="button"
                      onClick={() => selectSuggestion(suggestion)}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-600"
                    >
                      {suggestion.title}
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
          {popularSearches.map((term, index) => (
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
