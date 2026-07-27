
import { useState, useEffect, useMemo } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { Tour } from '../ToursPage';

export interface SearchFilters {
  searchTerm: string;
  locations: string[];
  durations: string[];
  priceRange: [number, number];
  features: string[];
  sortBy: string;
  tourTypes: string[];
}

export const useAdvancedTourSearch = (tours: Tour[]) => {
  const [filters, setFilters] = useState<SearchFilters>({
    searchTerm: '',
    locations: [],
    durations: [],
    priceRange: [0, 3000],
    features: [],
    sortBy: 'recommended',
    tourTypes: []
  });

  const debouncedSearchTerm = useDebounce(filters.searchTerm, 300);

  // Extract unique values for filter options
  const filterOptions = useMemo(() => {
    const locations = [...new Set(tours.map(tour => tour.location).filter(Boolean))];
    const durations = ["Medio día", "1 día", "2-3 días", "Semana completa"];
    const features = [...new Set(tours.flatMap(tour => tour.features || []))];
    const tourTypes = [...new Set(tours.map(tour => tour.type).filter(Boolean))];
    
    return { locations, durations, features, tourTypes };
  }, [tours]);

  // Apply all filters
  const filteredTours = useMemo(() => {
    let result = [...tours];

    // Search term filter
    if (debouncedSearchTerm.trim()) {
      const searchLower = debouncedSearchTerm.toLowerCase();
      result = result.filter(tour =>
        tour.title.toLowerCase().includes(searchLower) ||
        tour.description.toLowerCase().includes(searchLower) ||
        tour.location?.toLowerCase().includes(searchLower) ||
        tour.features?.some(feature => feature.toLowerCase().includes(searchLower))
      );
    }

    // Location filter
    if (filters.locations.length > 0) {
      result = result.filter(tour =>
        tour.location && filters.locations.some(location =>
          tour.location?.includes(location)
        )
      );
    }

    // Duration filter
    if (filters.durations.length > 0) {
      result = result.filter(tour => {
        if (!tour.duration) return false;
        
        return filters.durations.some(duration => {
          if (duration === "Medio día" && 
              (tour.duration.includes("horas") || parseFloat(tour.duration) < 6)) {
            return true;
          }
          if (duration === "1 día" && 
              (tour.duration.includes("1 día") || 
               (parseFloat(tour.duration) >= 6 && parseFloat(tour.duration) <= 12))) {
            return true;
          }
          if (duration === "2-3 días" && 
              (tour.duration.includes("2 día") || tour.duration.includes("3 día"))) {
            return true;
          }
          if (duration === "Semana completa" && parseFloat(tour.duration) >= 5) {
            return true;
          }
          return false;
        });
      });
    }

    // Price range filter
    result = result.filter(tour =>
      tour.price >= filters.priceRange[0] && tour.price <= filters.priceRange[1]
    );

    // Features filter
    if (filters.features.length > 0) {
      result = result.filter(tour =>
        tour.features && filters.features.some(feature =>
          tour.features?.includes(feature)
        )
      );
    }

    // Tour type filter
    if (filters.tourTypes.length > 0) {
      result = result.filter(tour =>
        tour.type && filters.tourTypes.includes(tour.type)
      );
    }

    // Apply sorting
    switch (filters.sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "duration":
        result.sort((a, b) => {
          const getHours = (duration: string) => {
            if (duration.includes("día")) return parseInt(duration) * 24;
            const match = duration.match(/(\d+)\s*(?:horas?|h)/i);
            return match ? parseInt(match[1]) : 24;
          };
          return getHours(a.duration) - getHours(b.duration);
        });
        break;
      case "recommended":
      default:
        result.sort((a, b) => {
          const sortA = a.sort_order ?? 0;
          const sortB = b.sort_order ?? 0;
          if (sortA !== sortB) return sortA - sortB;

          if (a.type === "featured" && b.type !== "featured") return -1;
          if (a.type !== "featured" && b.type === "featured") return 1;
          return (b.rating || 0) - (a.rating || 0);
        });
        break;
    }

    return result;
  }, [tours, debouncedSearchTerm, filters]);

  const updateFilter = <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      searchTerm: '',
      locations: [],
      durations: [],
      priceRange: [0, 3000],
      features: [],
      sortBy: 'recommended',
      tourTypes: []
    });
  };

  const hasActiveFilters = useMemo(() => {
    return filters.searchTerm.trim() !== '' ||
           filters.locations.length > 0 ||
           filters.durations.length > 0 ||
           filters.priceRange[0] > 0 ||
           filters.priceRange[1] < 3000 ||
           filters.features.length > 0 ||
           filters.tourTypes.length > 0;
  }, [filters]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.searchTerm.trim()) count++;
    if (filters.locations.length > 0) count++;
    if (filters.durations.length > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 3000) count++;
    if (filters.features.length > 0) count++;
    if (filters.tourTypes.length > 0) count++;
    return count;
  }, [filters]);

  return {
    filters,
    filteredTours,
    filterOptions,
    updateFilter,
    resetFilters,
    hasActiveFilters,
    activeFiltersCount
  };
};
