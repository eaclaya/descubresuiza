
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import { TourCard } from "@/pages/tours/components/TourCard";
import SwissProgressBar from "@/components/SwissProgressBar";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  image_url: string;
  type: string;
  url: string;
}

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchTerm, setSearchTerm] = useState(query);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Simulación de búsqueda
  useEffect(() => {
    if (query) {
      setIsLoading(true);
      
      // Simular llamada a API de búsqueda
      setTimeout(() => {
        // Resultados de ejemplo basados en la consulta
        const mockResults: SearchResult[] = [
          {
            id: "tour-1",
            title: "Tour de Zúrich",
            description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura y gastronomía en un tour inolvidable.",
            image_url: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
            type: "tour",
            url: "/tours/zurich"
          },
          {
            id: "tour-2",
            title: "Alpes Suizos",
            description: "Explora los majestuosos Alpes Suizos con vistas panorámicas, pueblos pintorescos y naturaleza impresionante.",
            image_url: "/lovable-uploads/87538494-5446-4c38-bf20-f2f8c9ffd9c6.jpg",
            type: "tour",
            url: "/tours/alpes"
          },
          {
            id: "serv-1",
            title: "Traslados en Suiza",
            description: "Servicio de traslados privados y personalizados en toda Suiza, con vehículos de lujo y choferes profesionales.",
            image_url: "/lovable-uploads/dc2f3987-1f85-4f4f-9264-a540621e18a0.jpg",
            type: "servicio",
            url: "/servicios/traslados"
          }
        ];
        
        // Filtrar resultados según la consulta
        const filtered = mockResults.filter(item => 
          item.title.toLowerCase().includes(query.toLowerCase()) || 
          item.description.toLowerCase().includes(query.toLowerCase())
        );
        
        setResults(filtered);
        setIsLoading(false);
      }, 800);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm });
    }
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
            
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-red-600 border-r-transparent" role="status">
                  <span className="sr-only">Cargando...</span>
                </div>
                <p className="mt-4 text-gray-600">Buscando resultados...</p>
              </div>
            ) : (
              <>
                {results.length > 0 ? (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold mb-6">Se encontraron {results.length} resultados</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {results.map(result => (
                        <TourCard
                          key={result.id}
                          id={result.id}
                          title={result.title}
                          description={result.description}
                          imageUrl={result.image_url}
                          url={result.url}
                        />
                      ))}
                    </div>
                  </div>
                ) : query ? (
                  <div className="text-center py-12">
                    <div className="bg-gray-50 inline-flex p-4 rounded-full mb-6">
                      <Search className="h-12 w-12 text-gray-400" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">No se encontraron resultados</h2>
                    <p className="text-gray-600 mb-6">
                      No hemos encontrado resultados que coincidan con "{query}".
                    </p>
                    <div className="space-y-4">
                      <p className="text-gray-600">Sugerencias:</p>
                      <ul className="text-gray-600 list-disc list-inside max-w-md mx-auto text-left">
                        <li>Revisa la ortografía de las palabras</li>
                        <li>Utiliza términos más generales</li>
                        <li>Prueba con palabras clave diferentes</li>
                        <li>Navega por nuestras categorías principales</li>
                      </ul>
                    </div>
                    <div className="mt-8">
                      <Button className="bg-red-600 hover:bg-red-700" asChild>
                        <a href="/tours">Ver todos los tours</a>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-600">
                      Introduce términos de búsqueda para encontrar tours, destinos o servicios.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default SearchPage;
