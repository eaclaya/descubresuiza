
import { Link } from "react-router-dom";
import { CalendarRange, MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import DOMPurify from 'dompurify';

// Definimos la interfaz Tour localmente para no depender de importaciones externas
export interface Tour {
  id: string;
  title: string;
  description: string;
  price: number;
  regularPrice?: number;
  duration: string;
  features?: string[];
  image_url: string;
  images?: string[];
  type?: string;
  max_people?: number;
  rating?: number;
  reviewsCount?: number;
  location?: string;
}

// Actualizamos las props para incluir results, query e isLoading
type SearchResultsProps = {
  query: string;
  results?: Tour[];
  isLoading?: boolean;
};

const SearchResults = ({ query, results = [], isLoading = false }: SearchResultsProps) => {
  const getTourUrl = (tour: Tour) => {
    if (tour.type === 'zurich') return '/tours/zurich';
    if (tour.type === 'alpes') return '/tours/alpes';
    if (tour.type === 'appenzell') return '/tours/appenzell';
    if (tour.type === 'combinado') return '/tours/pack';
    if (tour.type === 'personalizado') return '/tours/personalizado';
    return '/tours';
  };
  
  // Resaltar palabras clave de la búsqueda en el texto (sanitizado para prevenir XSS)
  const highlightText = (text: string, query: string) => {
    if (!query || !text) return text;
    
    const keywords = query.split(/\s+/).filter(word => word.length > 2);
    
    if (keywords.length === 0) return text;
    
    // Sanitize the input text first to prevent XSS
    let highlightedText = DOMPurify.sanitize(text, { ALLOWED_TAGS: [] });
    
    keywords.forEach(keyword => {
      // Escape special regex characters in the keyword
      const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(${escapedKeyword})`, 'gi');
      highlightedText = highlightedText.replace(regex, '<span class="bg-yellow-100 font-medium">$1</span>');
    });
    
    // Sanitize the final output with allowed span tags only
    return <span dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(highlightedText, { ALLOWED_TAGS: ['span'], ALLOWED_ATTR: ['class'] }) }} />;
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (results.length === 0 && query) {
    return (
      <div className="text-center p-8 bg-white rounded-lg shadow-sm">
        <h3 className="text-xl font-bold text-gray-700 mb-2">No se encontraron resultados para "{query}"</h3>
        <p className="text-gray-600 mb-6">
          Intenta con otras palabras clave o explora nuestros tours populares.
        </p>
        <Link to="/tours" className="inline-block bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md">
          Ver todos los tours
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {query && (
        <p className="text-gray-600 mb-4">Se encontraron {results.length} resultados para "{query}":</p>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((tour) => (
          <Link key={tour.id} to={getTourUrl(tour)} className="group">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
              <div className="relative h-48 bg-gray-200">
                {tour.image_url ? (
                  <img 
                    src={tour.image_url} 
                    alt={tour.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                ) : (
                  <div className="flex items-center justify-center h-full bg-gray-200">
                    <span className="text-gray-400">Sin imagen</span>
                  </div>
                )}
                {tour.type && (
                  <Badge className="absolute top-3 right-3 bg-red-600">
                    {tour.type === 'zurich' ? 'Zúrich' : 
                     tour.type === 'alpes' ? 'Alpes Suizos' : 
                     tour.type === 'appenzell' ? 'Appenzell' : 
                     tour.type === 'combinado' ? 'Tours Combinados' : 
                     'Tour Personalizado'}
                  </Badge>
                )}
              </div>
              
              <div className="p-4 flex-grow flex flex-col">
                <div className="flex-grow">
                  <h3 className="font-bold text-lg group-hover:text-red-600 transition-colors">
                    {highlightText(tour.title, query)}
                  </h3>
                  
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                    {highlightText(tour.description, query)}
                  </p>
                  
                  <div className="mt-4 flex flex-wrap gap-y-2">
                    <div className="w-full sm:w-auto flex items-center text-xs text-gray-500 mr-4">
                      <CalendarRange className="w-4 h-4 mr-1 text-red-500" />
                      <span>{tour.duration || '1 día'}</span>
                    </div>
                    
                    {tour.location && (
                      <div className="w-full sm:w-auto flex items-center text-xs text-gray-500 mr-4">
                        <MapPin className="w-4 h-4 mr-1 text-red-500" />
                        <span>{highlightText(tour.location, query)}</span>
                      </div>
                    )}
                    
                    {tour.max_people && (
                      <div className="w-full sm:w-auto flex items-center text-xs text-gray-500">
                        <Users className="w-4 h-4 mr-1 text-red-500" />
                        <span>Hasta {tour.max_people} personas</span>
                      </div>
                    )}
                  </div>
                  
                  {tour.features && tour.features.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {tour.features.slice(0, 3).map((feature, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {highlightText(feature, query)}
                        </Badge>
                      ))}
                      {tour.features.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{tour.features.length - 3} más
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
                  <div className="text-red-600 font-semibold">
                    Desde CHF {tour.price}
                  </div>
                  
                  <div className="flex items-center">
                    <div className="flex items-center">
                      <svg className="w-4 h-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-sm text-gray-600">
                        {tour.rating ? tour.rating.toFixed(1) : '4.5'}
                      </span>
                    </div>
                    
                    {tour.reviewsCount && tour.reviewsCount > 0 && (
                      <span className="text-xs text-gray-500 ml-1">
                        ({tour.reviewsCount})
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
