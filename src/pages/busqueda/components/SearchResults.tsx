
import React from 'react';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { TourCard } from '@/pages/tours/components/TourCard';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  image_url: string;
  type: string;
  url: string;
}

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
  isLoading: boolean;
}

const SearchResults: React.FC<SearchResultsProps> = ({ results, query, isLoading }) => {
  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-red-600 border-r-transparent" role="status">
          <span className="sr-only">Cargando...</span>
        </div>
        <p className="mt-4 text-gray-600">Buscando resultados...</p>
      </div>
    );
  }

  if (results.length > 0) {
    return (
      <div className="space-y-8">
        <h2 className="text-2xl font-bold mb-6">Se encontraron {results.length} resultados</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map(result => (
            <TourCard
              key={result.id}
              tour={{
                id: result.id,
                title: result.title,
                description: result.description,
                image_url: result.image_url,
                type: result.type,
                url: result.url,
                location: "",
                duration: "",
                features: [],
                price: {
                  regular: 0,
                  discount: 0
                }
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (query) {
    return (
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
    );
  }

  return (
    <div className="text-center py-12">
      <p className="text-gray-600">
        Introduce términos de búsqueda para encontrar tours, destinos o servicios.
      </p>
    </div>
  );
};

export default SearchResults;
