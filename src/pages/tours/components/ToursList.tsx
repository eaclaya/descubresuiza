import { useTranslation } from "react-i18next";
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
const ALLOWED_TOURS = ["zurich", "alpes", "appenzell", "pack", "personalizado"];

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
  const { t } = useTranslation();
  // Filtrar solo los tours permitidos
  const filteredTours = tours.filter(tour => ALLOWED_TOURS.includes(tour.id));
  
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-t-3 border-b-3 border-red-600"></div>
        <p className="mt-4 text-gray-600">{t('tours.loading', 'Loading available tours...')}</p>
      </div>
    );
  }
  
  if (filteredTours.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-lg shadow-sm">
        <div className="flex justify-center mb-6">
          <FileSearch className="h-16 w-16 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">{t('tours.noToursFound', 'No tours found')}</h3>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          {t('tours.noToursFoundDesc', 'No tours matching your search were found. Try adjusting the filters or search for another experience.')}
        </p>
        <Button 
          variant="outline" 
          onClick={resetFilters} 
          className="px-8 py-2 border-red-500 text-red-600 hover:bg-red-50"
        >
          {t('tours.filter.reset')}
        </Button>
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
        {filteredTours.map((tour) => (
          <TourCard 
            key={tour.id} 
            tour={tour} 
            pricing={tourPrices[tour.id]}
            variants={item}
          />
        ))}
      </motion.div>
      
      {showTotal && filteredTours.length > 0 && (
        <div className="flex justify-center mt-10">
          <p className="text-gray-600">
            {t('tours.showingTours', { count: filteredTours.length, total: filteredTours.length, defaultValue: `Showing ${filteredTours.length} of ${filteredTours.length} available tours` })}
          </p>
        </div>
      )}
    </>
  );
};
