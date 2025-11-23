
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, X, AlertCircle } from "lucide-react";
import SearchResults, { Tour } from "./components/SearchResults";
import SwissProgressBar from "@/components/SwissProgressBar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { apiClient } from "@/lib/api-client";

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchTerm, setSearchTerm] = useState(query);
  const [results, setResults] = useState<Tour[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  // Búsqueda mejorada usando la función SQL search_tours
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const fetchSearchResults = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await apiClient.searchTours(query);
        const tours = Array.isArray((response as any)?.data) ? (response as any).data : response;

        if (tours && tours.length > 0) {
          const searchResults: Tour[] = tours.map((tour: any) => ({
            id: String(tour.id),
            title: tour.title,
            description: tour.short_description || tour.description || '',
            image_url: tour.featured_image_url || '/placeholder.svg',
            type: tour.category || 'personalizado',
            price: tour.base_price || 0,
            duration: tour.duration_hours ? `${tour.duration_hours} horas` : '1 día',
            rating: tour.rating || 4.5,
            reviewsCount: tour.reviews_count || 0,
            features: tour.features || [],
            max_people: tour.max_participants || undefined,
            location: tour.stops?.[0]?.title || ''
          }));

          setResults(searchResults);

          // Generar sugerencias a partir de los títulos de los tours devueltos
          const derivedSuggestions = tours
            .flatMap((tour: any) => (tour.title || '').split(' '))
            .filter((word: string) => word.length > 3);
          setSuggestions([...new Set(derivedSuggestions)].slice(0, 5));
        } else {
          setResults([]);
          setSuggestions([]);
        }
      } catch (err) {
        console.error("Error en la búsqueda:", err);
        setError("Ocurrió un error al buscar tours. Por favor, inténtalo de nuevo.");
        
        // En caso de error, usar datos de respaldo
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchSearchResults();
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm });
    }
  };
  
  const trySuggestion = (suggestion: string) => {
    setSearchTerm(suggestion);
    setSearchParams({ q: suggestion });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Resultados de búsqueda: {query} | Descubre Suiza</title>
        <meta name="description" content={`Resultados de búsqueda para ${query} en Descubre Suiza. Tours, servicios y experiencias en Suiza.`} />
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow">
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-red-600 mb-4">Resultados de búsqueda</h1>
              {query && (
                <p className="text-lg text-gray-600">
                  Mostrando resultados para: <span className="font-semibold">"{query}"</span>
                </p>
              )}
            </div>
            
            <div className="max-w-2xl mx-auto mb-12">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="Buscar tours, destinos, servicios..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-10 py-6 text-lg"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="absolute right-12 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
                <Button 
                  type="submit" 
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-red-600 hover:bg-red-700 h-10"
                >
                  Buscar
                </Button>
              </form>
            </div>
            
            {error && (
              <Alert variant="warning" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            {results.length === 0 && !isLoading && query && suggestions.length > 0 && (
              <div className="max-w-2xl mx-auto mb-8">
                <p className="text-sm text-gray-600 mb-2">¿Quisiste decir?</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => trySuggestion(suggestion)}
                      className="text-red-600 border-red-200 hover:bg-red-50"
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            
            <SearchResults query={query} results={results} isLoading={isLoading} />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default SearchPage;
