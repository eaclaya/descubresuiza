
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TourCard } from "./TourCard";
import { Tour, TourPlans } from "../ToursPage";
import { FileSearch } from "lucide-react";

interface ToursListProps {
  loading: boolean;
  tours: Tour[];
  totalTours: number;
  container: any;
  item: any;
  tourPrices: TourPlans;
  resetFilters: () => void;
  showTotal?: boolean;
}

// Lista de tours a mostrar (por ID)
const ALLOWED_TOURS = ["zurich", "alpes", "appenzell", "pack", "personalizado", "interlaken", "lucerna", "berna"];

export const ToursList = ({
  loading,
  tours,
  totalTours,
  container,
  item,
  tourPrices,
  resetFilters,
  showTotal = true
}: ToursListProps) => {
  // Filtrar solo los tours permitidos
  const filteredTours = tours.filter(tour => ALLOWED_TOURS.includes(tour.id));
  
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-t-3 border-b-3 border-red-600"></div>
        <p className="mt-4 text-gray-600">Cargando tours disponibles...</p>
      </div>
    );
  }
  
  if (filteredTours.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-lg shadow-sm">
        <div className="flex justify-center mb-6">
          <FileSearch className="h-16 w-16 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No se encontraron tours</h3>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">No se encontraron tours que coincidan con tu búsqueda. Intenta ajustar los filtros o buscar otra experiencia.</p>
        <Button 
          variant="outline" 
          onClick={resetFilters} 
          className="px-8 py-2 border-red-500 text-red-600 hover:bg-red-50"
        >
          Limpiar filtros
        </Button>
      </div>
    );
  }
  
  // Reorganizamos la estructura para mostrar los tours en un diseño más atractivo
  return (
    <>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {filteredTours.slice(0, 3).map((tour) => (
          <TourCard 
            key={tour.id} 
            tour={tour} 
            pricing={tourPrices[tour.id]}
            variants={item}
          />
        ))}
      </motion.div>

      {filteredTours.length > 3 && (
        <div className="relative mb-16">
          <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 border-t border-gray-200 z-0"></div>
          <div className="relative z-10 flex justify-center">
            <div className="bg-gray-50 px-6 py-2 text-lg font-semibold text-red-600">
              Tours Destacados
            </div>
          </div>
        </div>
      )}

      {filteredTours.length > 3 && (
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {filteredTours.slice(3).map((tour) => (
            <TourCard 
              key={tour.id} 
              tour={tour} 
              pricing={tourPrices[tour.id]}
              variants={item}
              compact={true}
            />
          ))}
        </motion.div>
      )}
      
      {showTotal && filteredTours.length > 0 && (
        <div className="flex justify-center mt-10">
          <p className="text-gray-600">
            Mostrando {filteredTours.length} de {totalTours} tours disponibles
          </p>
        </div>
      )}
    </>
  );
};
