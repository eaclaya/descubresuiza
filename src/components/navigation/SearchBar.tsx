
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  isOpen: boolean;
}

// Simulación de resultados de búsqueda para demostración
// En producción, esto vendría de una API o base de datos
const mockSearchResults = {
  "suiza": [
    { title: "Tour por Zúrich", url: "/tours/zurich" },
    { title: "Experiencias en Alpes Suizos", url: "/experiencias/alpes" },
    { title: "Mejores lugares para visitar en Suiza", url: "/blog/lugares-suiza" }
  ],
  "zurich": [
    { title: "Tour por Zúrich", url: "/tours/zurich" },
    { title: "Un día en Zúrich", url: "/blog/un-dia-zurich" }
  ],
  "alpes": [
    { title: "Excursión a los Alpes", url: "/tours/alpes" },
    { title: "Experiencias en Alpes Suizos", url: "/experiencias/alpes" }
  ]
};

const SearchBar = ({ isOpen }: SearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<Array<{ title: string; url: string }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      setResults([]);
      setNoResults(false);
      return;
    }
    
    setIsSearching(true);
    
    // Simular llamada a API con un pequeño retraso
    setTimeout(() => {
      const term = searchTerm.toLowerCase();
      
      // Buscar en nuestros resultados mock
      // En producción, aquí haría una llamada a la API o base de datos
      const foundResults = Object.entries(mockSearchResults)
        .filter(([key]) => key.includes(term))
        .flatMap(([, values]) => values);
      
      setResults(foundResults);
      setNoResults(foundResults.length === 0);
      setIsSearching(false);
    }, 300);
  };

  const handleResultClick = (url: string) => {
    setSearchTerm("");
    setResults([]);
    navigate(url);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="border-t border-gray-100 py-3 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSearch} className="relative">
          <input 
            type="text" 
            placeholder="Buscar destinos, tours, actividades..." 
            className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent" 
            aria-label="Buscar en el sitio" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoComplete="off"
          />
          <Button
            type="submit"
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 transform -translate-y-1/2"
            aria-label="Buscar"
          >
            <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
          </Button>
        </form>
        
        {/* Resultados de búsqueda */}
        {(results.length > 0 || noResults || isSearching) && (
          <div className="absolute z-50 left-0 right-0 bg-white shadow-lg rounded-b-md border border-gray-200 mt-1 max-h-80 overflow-y-auto">
            {isSearching && (
              <div className="p-4 text-center">
                <div className="animate-spin w-6 h-6 border-t-2 border-red-600 border-r-2 rounded-full mx-auto"></div>
                <p className="text-sm text-gray-500 mt-2">Buscando...</p>
              </div>
            )}
            
            {!isSearching && noResults && (
              <div className="p-4 text-center">
                <p className="text-sm text-gray-500">No se encontraron resultados para "{searchTerm}"</p>
              </div>
            )}
            
            {!isSearching && results.length > 0 && (
              <ul className="py-2">
                {results.map((result, index) => (
                  <li key={index}>
                    <button
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors text-sm"
                      onClick={() => handleResultClick(result.url)}
                    >
                      {result.title}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default SearchBar;
