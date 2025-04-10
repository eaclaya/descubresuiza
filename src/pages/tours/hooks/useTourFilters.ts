
import { useState, useMemo } from "react";
import { Tour } from "../ToursPage";

export const useTourFilters = (tours: Tour[]) => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("recommended");
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  
  const locations = [
    "Zúrich", 
    "Alpes Suizos", 
    "Appenzell"
  ];
  
  const durations = [
    "Medio día", 
    "1 día", 
    "2-3 días", 
    "Semana completa"
  ];
  
  const handleLocationChange = (location: string) => {
    setSelectedLocations(prev => 
      prev.includes(location) 
        ? prev.filter(l => l !== location) 
        : [...prev, location]
    );
  };
  
  const handleDurationChange = (duration: string) => {
    setSelectedDurations(prev => 
      prev.includes(duration) 
        ? prev.filter(d => d !== duration) 
        : [...prev, duration]
    );
  };
  
  const resetFilters = () => {
    setSelectedLocations([]);
    setSelectedDurations([]);
    setPriceRange([0, 3000]);
    setSearchTerm("");
  };
  
  const filteredTours = useMemo(() => {
    let filtered = [...tours];
    
    // Filtrado por tipo (pestaña activa)
    if (activeTab !== "all") {
      filtered = filtered.filter(tour => tour.type === activeTab);
    }
    
    // Filtrado por término de búsqueda
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(tour => 
        tour.title.toLowerCase().includes(term) || 
        tour.description.toLowerCase().includes(term) ||
        (tour.features && tour.features.some(feature => feature.toLowerCase().includes(term)))
      );
    }
    
    // Filtrado por ubicación
    if (selectedLocations.length > 0) {
      filtered = filtered.filter(tour => 
        tour.location && selectedLocations.some(location => 
          tour.location?.includes(location)
        )
      );
    }
    
    // Filtrado por duración
    if (selectedDurations.length > 0) {
      filtered = filtered.filter(tour => {
        if (!tour.duration) return false;
        
        if (selectedDurations.includes("Medio día") && 
            (tour.duration.includes("horas") || tour.duration.includes("hora") || 
             parseFloat(tour.duration) < 6)) {
          return true;
        }
        
        if (selectedDurations.includes("1 día") && 
            (tour.duration.includes("1 día") || 
             (parseFloat(tour.duration) >= 6 && parseFloat(tour.duration) <= 12))) {
          return true;
        }
        
        if (selectedDurations.includes("2-3 días") && 
            (tour.duration.includes("2 día") || tour.duration.includes("3 día"))) {
          return true;
        }
        
        if (selectedDurations.includes("Semana completa") && 
            (parseFloat(tour.duration) >= 5)) {
          return true;
        }
        
        return false;
      });
    }
    
    // Filtrado por rango de precio
    filtered = filtered.filter(tour => 
      tour.price >= priceRange[0] && tour.price <= priceRange[1]
    );
    
    // Ordenamiento
    switch (sortOrder) {
      case "price_asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "duration":
        filtered.sort((a, b) => {
          const getHours = (duration: string) => {
            if (duration.includes("día")) {
              return parseInt(duration) * 24;
            }
            const match = duration.match(/(\d+)\s*(?:horas?|h)/i);
            return match ? parseInt(match[1]) : 24;
          };
          return getHours(a.duration) - getHours(b.duration);
        });
        break;
      case "recommended":
      default:
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
    }
    
    return filtered;
  }, [tours, activeTab, searchTerm, selectedLocations, selectedDurations, priceRange, sortOrder]);
  
  const hasActiveFilters = selectedLocations.length > 0 || 
                          selectedDurations.length > 0 || 
                          priceRange[0] > 0 || 
                          priceRange[1] < 3000 || 
                          searchTerm.trim() !== "";

  return {
    activeTab,
    setActiveTab,
    searchTerm,
    setSearchTerm,
    sortOrder,
    setSortOrder,
    selectedLocations,
    selectedDurations,
    locations,
    durations,
    priceRange,
    filteredTours,
    hasActiveFilters,
    handleLocationChange,
    handleDurationChange,
    resetFilters
  };
};
