
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TourCard } from "./TourCard";
import { Tour } from "../ToursPage";
import { useState } from "react";
import { 
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from "@/components/ui/pagination";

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
  const [currentPage, setCurrentPage] = useState(1);
  const toursPerPage = 6;
  
  // Calculate pagination
  const indexOfLastTour = currentPage * toursPerPage;
  const indexOfFirstTour = indexOfLastTour - toursPerPage;
  const currentTours = tours.slice(indexOfFirstTour, indexOfLastTour);
  const totalPages = Math.ceil(tours.length / toursPerPage);

  // Change page
  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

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
        {currentTours.map((tour) => (
          <TourCard 
            key={tour.id} 
            tour={tour} 
            pricing={tourPrices[tour.id]}
            variants={item}
          />
        ))}
      </motion.div>
      
      {showTotal && tours.length > 0 && (
        <div className="flex flex-col items-center mt-8 gap-4">
          <p className="text-gray-500">
            Mostrando {indexOfFirstTour + 1}-{indexOfLastTour > tours.length ? tours.length : indexOfLastTour} de {tours.length} tours disponibles
          </p>
          
          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                {currentPage > 1 && (
                  <PaginationItem>
                    <PaginationPrevious onClick={() => paginate(currentPage - 1)} />
                  </PaginationItem>
                )}
                
                {Array.from({ length: totalPages }).map((_, index) => (
                  <PaginationItem key={index}>
                    <PaginationLink 
                      isActive={currentPage === index + 1}
                      onClick={() => paginate(index + 1)}
                    >
                      {index + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                
                {currentPage < totalPages && (
                  <PaginationItem>
                    <PaginationNext onClick={() => paginate(currentPage + 1)} />
                  </PaginationItem>
                )}
              </PaginationContent>
            </Pagination>
          )}
        </div>
      )}
    </>
  );
};

export default ToursList;
