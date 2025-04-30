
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
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription } from "@/components/ui/alert";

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
        // Usar la función search_tours creada en la base de datos
        const { data, error } = await supabase
          .rpc('search_tours', { search_term: query })
          .order('relevance', { ascending: false });
          
        if (error) {
          throw error;
        }
        
        if (data && data.length > 0) {
          // Convertir los resultados al formato Tour
          const searchResults: Tour[] = data.map(tour => ({
            id: tour.id,
            title: tour.title,
            description: tour.description || '',
            image_url: tour.image_url || '',
            type: tour.type || 'personalizado',
            price: tour.price || 0,
            duration: tour.duration || '1 día',
            rating: tour.rating || 4.5,
            reviewsCount: tour.reviews_count || 0,
            features: tour.features || [],
            max_people: tour.max_people
          }));
          
          setResults(searchResults);
        } else {
          // Si no hay resultados exactos, buscar términos similares para sugerencias
          const { data: similarTerms } = await supabase
            .from('tours')
            .select('title, description')
            .limit(5);
            
          if (similarTerms && similarTerms.length > 0) {
            // Extraer palabras clave de títulos y descripciones para sugerencias
            const allTerms = similarTerms.flatMap(item => 
              [...(item.title?.split(' ') || []), ...(item.description?.split(' ') || [])]
                .filter(word => word.length > 3)
            );
            
            // Encontrar términos similares al término de búsqueda
            const uniqueTerms = [...new Set(allTerms)];
            const similarSuggestions = uniqueTerms
              .filter(term => {
                const similarity = levenshteinDistance(term.toLowerCase(), query.toLowerCase());
                return similarity <= 3 && similarity > 0; // términos razonablemente similares
              })
              .slice(0, 5);
              
            setSuggestions(similarSuggestions);
          }
          
          setResults([]);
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
  
  // Función auxiliar para calcular la distancia de Levenshtein (similaridad de cadenas)
  const levenshteinDistance = (a: string, b: string): number => {
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;
  
    const matrix = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(null));
  
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
      }
    }
  
    return matrix[a.length][b.length];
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
