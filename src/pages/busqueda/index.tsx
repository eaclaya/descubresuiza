
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import SearchResults from "./components/SearchResults";
import SwissProgressBar from "@/components/SwissProgressBar";
import { supabase } from "@/integrations/supabase/client";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  image_url: string;
  type: string;
  url?: string;
  price: number;
  duration?: string;
  rating?: number;
  reviewsCount?: number;
  location?: string;
  features?: string[];
  regularPrice?: number;
  max_people?: number;
  images?: string[];
}

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchTerm, setSearchTerm] = useState(query);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Búsqueda real usando Supabase
  useEffect(() => {
    if (query) {
      setIsLoading(true);
      
      const fetchSearchResults = async () => {
        try {
          const { data, error } = await supabase
            .from('tours')
            .select('*')
            .or(`title.ilike.%${query}%, description.ilike.%${query}%`)
            .order('rating', { ascending: false });
            
          if (error) {
            console.error("Error al buscar tours:", error);
            throw error;
          }
          
          // Convertir los resultados al formato SearchResult
          const searchResults = data?.map(tour => ({
            id: tour.id,
            title: tour.title,
            description: tour.description || '',
            image_url: tour.image_url || '',
            type: tour.type || 'personalizado',
            price: parseFloat(tour.price) || 0,
            duration: tour.duration,
            rating: parseFloat(tour.rating) || 4.5,
            reviewsCount: tour.reviews_count || 0,
            location: tour.location,
            features: tour.features,
            max_people: tour.max_people
          }));
          
          setResults(searchResults || []);
        } catch (err) {
          console.error("Error en la búsqueda:", err);
          // Usar datos de fallback en caso de error
          setResults([
            {
              id: "tour-1",
              title: "Tour de Zúrich",
              description: "Descubre la vibrante ciudad de Zúrich, combinando historia, cultura y gastronomía en un tour inolvidable.",
              image_url: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
              type: "zurich",
              price: 170,
              duration: "1 día"
            },
            {
              id: "tour-2",
              title: "Alpes Suizos",
              description: "Explora los majestuosos Alpes Suizos con vistas panorámicas, pueblos pintorescos y naturaleza impresionante.",
              image_url: "/lovable-uploads/87538494-5446-4c38-bf20-f2f8c9ffd9c6.jpg",
              type: "alpes",
              price: 200,
              duration: "1 día"
            },
            {
              id: "serv-1",
              title: "Traslados en Suiza",
              description: "Servicio de traslados privados y personalizados en toda Suiza, con vehículos de lujo y choferes profesionales.",
              image_url: "/lovable-uploads/dc2f3987-1f85-4f4f-9264-a540621e18a0.jpg",
              type: "servicio",
              price: 120,
              duration: "Por trayecto"
            }
          ]);
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchSearchResults();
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
            
            <SearchResults query={query} results={results} isLoading={isLoading} />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default SearchPage;
