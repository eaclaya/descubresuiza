
import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ToursPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const ToursPagination: React.FC<ToursPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange
}) => {
  const pageNumbers = [];
  
  // Logic to determine which page numbers to show
  if (totalPages <= 5) {
    // If we have 5 or fewer pages, show all pages
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
  } else {
    // Always show first page
    pageNumbers.push(1);
    
    // Calculate start and end of the page range
    let startPage = Math.max(2, currentPage - 1);
    let endPage = Math.min(totalPages - 1, currentPage + 1);
    
    // Adjust to show 3 pages in the middle
    if (currentPage <= 2) {
      endPage = 3;
    } else if (currentPage >= totalPages - 1) {
      startPage = totalPages - 2;
    }
    
    // Add ellipsis before middle pages if necessary
    if (startPage > 2) {
      pageNumbers.push("...");
    }
    
    // Add middle pages
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    
    // Add ellipsis after middle pages if necessary
    if (endPage < totalPages - 1) {
      pageNumbers.push("...");
    }
    
    // Always show last page
    pageNumbers.push(totalPages);
  }
  
  return (
    <div className="flex justify-center items-center space-x-2 my-8">
      <Button 
        variant="outline" 
        size="icon"
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1}
        aria-label="Página anterior"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      {pageNumbers.map((page, index) => (
        page === "..." ? (
          <span key={`ellipsis-${index}`} className="px-2">...</span>
        ) : (
          <Button 
            key={`page-${page}`}
            variant={currentPage === page ? "default" : "outline"}
            className={currentPage === page ? "bg-red-600 hover:bg-red-700" : ""}
            onClick={() => onPageChange(page as number)}
            aria-label={`Ir a página ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </Button>
        )
      ))}
      
      <Button 
        variant="outline" 
        size="icon"
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages}
        aria-label="Página siguiente"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default ToursPagination;
