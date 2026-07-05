import { useState, useEffect, useRef, FormEvent } from "react";
import { motion } from "framer-motion";
import { Search, X, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/api-client";
import { useTranslation } from "react-i18next";

interface SearchBarProps {
  isOpen: boolean;
  onClose?: () => void;
}

interface TourResult {
  id: string;
  title: string;
  type?: string;
  description?: string;
}

const SearchBar = ({ isOpen, onClose }: SearchBarProps) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<TourResult[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  
  const popularSearchesKeys = [
    { key: 'tours.alps', fallback: "Alpes Suizos" },
    { key: 'tours.zurich', fallback: "Zúrich" },
    { key: 'servicesMenu.transfers', fallback: "Traslados" },
    { key: 'navigation.customTour', fallback: "Tour Personalizado" }
  ];
  
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
    
    // Cargar búsquedas recientes de localStorage
    const savedSearches = localStorage.getItem('recentSearches');
    if (savedSearches) {
      try {
        const parsedSearches = JSON.parse(savedSearches);
        if (Array.isArray(parsedSearches)) {
          setRecentSearches(parsedSearches.slice(0, 3));
        }
      } catch (e) {
        console.error('Error parsing recent searches:', e);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const searchTours = async () => {
      if (query.length > 2) {
        setIsLoading(true);
        try {
          const response = await apiClient.searchTours(query);
          const data = Array.isArray((response as any)?.data) ? (response as any).data : (Array.isArray(response as any) ? response as any : []);
          const mappedSuggestions: TourResult[] = data.slice(0, 5).map((tour: any) => ({
            id: String(tour.id),
            title: tour.title,
            type: tour.category,
            description: tour.short_description || tour.description
          }));

          setSuggestions(mappedSuggestions);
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
      // Guardar en búsquedas recientes
      const updatedSearches = [query, ...recentSearches.filter(item => item !== query)].slice(0, 3);
      setRecentSearches(updatedSearches);
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));

      // NAVEGAR SIEMPRE a /busqueda?q=...
      navigate(`/busqueda?q=${encodeURIComponent(query)}`);

      setQuery("");              // limpiar la búsqueda tras enviar
      setSuggestions([]);        // limpiar sugerencias
      if (onClose) onClose();    // cerrar SearchBar si aplica
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const selectSuggestion = (suggestion: TourResult | string) => {
    if (typeof suggestion === 'string') {
      // Guardar en búsquedas recientes
      const updatedSearches = [suggestion, ...recentSearches.filter(item => item !== suggestion)].slice(0, 3);
      setRecentSearches(updatedSearches);
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
      
      navigate(`/busqueda?q=${encodeURIComponent(suggestion)}`);
    } else {
      // Si es un tour específico, dirigir a su página
      if (suggestion.type === 'zurich') {
        navigate(`/tours/zurich`);
      } else if (suggestion.type === 'alpes') {
        navigate(`/tours/alpes`);
      } else if (suggestion.type === 'appenzell') {
        navigate(`/tours/appenzell`);
      } else if (suggestion.type === 'combinado') {
        navigate(`/tours/pack`);
      } else if (suggestion.type === 'personalizado') {
        navigate(`/tours/personalizado`);
      } else {
        navigate(`/busqueda?q=${encodeURIComponent(suggestion.title)}`);
      }
    }
    
    setQuery("");
    setSuggestions([]);
    if (onClose) onClose();
  };

  // Función para resaltar términos de búsqueda en el texto
  const highlightMatch = (text: string, query: string) => {
    if (!query || !text) return text;
    
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    
    return (
      <>
        {parts.map((part, i) => 
          regex.test(part) ? <span key={i} className="bg-yellow-100 font-medium">{part}</span> : part
        )}
      </>
    );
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
            placeholder={t('tours.search.placeholder', 'Buscar tours, destinos, actividades...')} 
            className="w-full px-4 py-3 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent shadow-sm" 
            aria-label={t('common.searchSite', 'Buscar en el sitio')} 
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
                aria-label={t('common.clearSearch', 'Limpiar búsqueda')}
              >
                <X className="h-5 w-5" />
              </button>
            )}
            <button
              type="submit"
              className="p-1 text-red-600 hover:text-red-700"
              aria-label={t('common.search', 'Buscar')}
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
          
          {/* Sugerencias de búsqueda */}
          {suggestions.length > 0 && (
            <div className="absolute z-50 mt-1 w-full bg-white rounded-lg border border-gray-200 shadow-lg max-h-80 overflow-y-auto">
              <ul>
                {suggestions.map((suggestion) => (
                  <li key={suggestion.id} className="border-b border-gray-100 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => selectSuggestion(suggestion)}
                      className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">
                        {highlightMatch(suggestion.title, query)}
                      </div>
                      {suggestion.description && (
                        <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                          {highlightMatch(suggestion.description, query)}
                        </div>
                      )}
                      <div className="text-xs text-gray-400 mt-1">
                        {suggestion.type === 'zurich' && t('tours.zurich', 'Tour de Zúrich')}
                        {suggestion.type === 'alpes' && t('tours.alps', 'Tour de los Alpes Suizos')}
                        {suggestion.type === 'appenzell' && t('tours.appenzell', 'Tour de Appenzell')}
                        {suggestion.type === 'combinado' && t('tours.combined', 'Tour Combinado')}
                        {suggestion.type === 'personalizado' && t('navigation.customTour', 'Tour Personalizado')}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>
        
        <div className="mt-3">
          {/* Búsquedas recientes */}
          {recentSearches.length > 0 && (
            <div className="mb-2">
              <span className="text-sm text-gray-500 mr-2">{t('search.recent', 'Búsquedas recientes:')}</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {recentSearches.map((term, index) => (
                  <button
                    key={index}
                    onClick={() => selectSuggestion(term)}
                    className="text-sm bg-gray-50 hover:bg-gray-100 border border-gray-200 px-3 py-1 rounded-full text-gray-700 hover:text-red-600 transition-colors flex items-center"
                  >
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Búsquedas populares */}
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="text-sm text-gray-500">{t('search.popular', 'Búsquedas populares:')}</span>
            {popularSearchesKeys.map((item, index) => {
              const term = t(item.key, item.fallback);
              return (
                <button
                  key={index}
                  onClick={() => selectSuggestion(term)}
                  className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-700 hover:text-red-600 transition-colors"
                >
                  {term}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SearchBar;
