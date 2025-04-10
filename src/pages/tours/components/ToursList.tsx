
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TourCard } from "./TourCard";
import { Tour } from "../ToursPage";

export interface ToursListProps {
  loading: boolean;
  tours: Tour[];
  totalTours: number;
  container: any;
  item: any;
  tourPrices: any;
  resetFilters: () => void;
  showTotal?: boolean;
}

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
  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (tours.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">No se encontraron tours que coincidan con tu búsqueda.</p>
        <Button variant="outline" onClick={resetFilters}>Limpiar filtros</Button>
      </div>
    );
  }

  return (
    <>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {tours.map((tour) => (
          <TourCard 
            key={tour.id} 
            tour={tour} 
            pricing={tourPrices[tour.id]}
            variants={item}
          />
        ))}
      </motion.div>
      
      {showTotal && tours.length > 0 && (
        <div className="flex justify-center mt-8">
          <p className="text-gray-500">
            Mostrando {tours.length} de {totalTours} tours disponibles
          </p>
        </div>
      )}
    </>
  );
};

export default ToursList;
