
import { useState, useEffect } from "react";
import { Tour } from "../ToursPage";

export const useTourFilters = (tours: Tour[]) => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("recommended");
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  const [filteredTours, setFilteredTours] = useState<Tour[]>(tours);
  
  // Extract unique locations and durations
  const locations = [...new Set(tours.map(tour => tour.location).filter(Boolean))];
  const durations = [
    "Medio día", 
    "1 día", 
    "2-3 días", 
    "Semana completa"
  ];

  // Apply filters whenever dependencies change
  useEffect(() => {
    let filtered = [...tours];
    
    // Filter by tab (tour type)
    if (activeTab !== "all") {
      filtered = filtered.filter(tour => tour.type === activeTab);
    }
    
    // Filter by search term
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(tour => 
        tour.title.toLowerCase().includes(term) || 
        tour.description.toLowerCase().includes(term) ||
        (tour.location && tour.location.toLowerCase().includes(term)) ||
        (tour.features && tour.features.some(feature => feature.toLowerCase().includes(term)))
      );
    }
    
    // Filter by location
    if (selectedLocations.length > 0) {
      filtered = filtered.filter(tour => 
        tour.location && selectedLocations.some(location => 
          tour.location?.includes(location)
        )
      );
    }
    
    // Filter by duration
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
    
    // Filter by price range
    filtered = filtered.filter(tour => 
      tour.price >= priceRange[0] && tour.price <= priceRange[1]
    );
    
    // Apply sorting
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
        // First sort by featured, then by rating
        filtered.sort((a, b) => {
          if (a.type === "featured" && b.type !== "featured") return -1;
          if (a.type !== "featured" && b.type === "featured") return 1;
          return (b.rating || 0) - (a.rating || 0);
        });
        break;
    }
    
    setFilteredTours(filtered);
  }, [tours, activeTab, searchTerm, sortOrder, selectedLocations, selectedDurations, priceRange]);
  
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
    setSortOrder("recommended");
  };
  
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
    priceRange,
    setPriceRange,
    filteredTours,
    locations,
    durations,
    hasActiveFilters,
    handleLocationChange,
    handleDurationChange,
    resetFilters
  };
};
