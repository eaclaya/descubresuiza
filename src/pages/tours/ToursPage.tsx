
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Filter, Search } from "lucide-react";
import { TourCard } from "./components/TourCard";
import { ToursList } from "./components/ToursList";
import { TourFilters } from "./components/TourFilters";
import { TourSearch } from "./components/TourSearch";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";

// Define and export the Tour and TourPlans interfaces
export interface Tour {
  id: string;
  title: string;
  name: string;
  description: string;
  image_url: string;
  price: number;
  regularPrice?: number;
  duration: string;
  difficulty: "easy" | "moderate" | "challenging";
  category: string;
  city: string;
  location?: string;
  features?: string[];
  max_people?: number;
  rating?: number;
  reviewsCount?: number;
  type?: string;
  // Add additional fields from the database
  available_dates?: string[];
  created_at?: string;
  detailed_description?: string;
  updated_at?: string;
}

export interface TourPlans {
  [tourId: string]: {
    group: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
}

// Define TourFiltersProps to match usage
export interface TourFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  tourCategories: { value: string; label: string; }[];
  tourCities: { value: string; label: string; }[];
  tourDifficulties: { value: string; label: string; }[];
}

interface FilterState {
  category: string;
  city: string;
  difficulty: string;
  priceRange: [number, number];
}

const initialFilterState: FilterState = {
  category: "all",
  city: "all",
  difficulty: "all",
  priceRange: [0, 2000],
};

const tourCategories = [
  { value: "all", label: "Todas las categorías" },
  { value: "cultural", label: "Cultural" },
  { value: "adventure", label: "Aventura" },
  { value: "nature", label: "Naturaleza" },
  { value: "gastronomic", label: "Gastronómico" },
];

const tourCities = [
  { value: "all", label: "Todas las ciudades" },
  { value: "zurich", label: "Zúrich" },
  { value: "lucerne", label: "Lucerna" },
  { value: "interlaken", label: "Interlaken" },
  { value: "bern", label: "Berna" },
];

const tourDifficulties = [
  { value: "all", label: "Todas las dificultades" },
  { value: "easy", label: "Fácil" },
  { value: "moderate", label: "Moderado" },
  { value: "challenging", label: "Desafiante" },
];

const ToursPage = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [filteredTours, setFilteredTours] = useState<Tour[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState(initialFilterState);
  const [loading, setLoading] = useState(true);
  const [totalTours, setTotalTours] = useState(0);

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  // Sample tour prices for the ToursList component
  const tourPrices: TourPlans = {};

  // Function to reset filters
  const resetFilters = () => {
    setFilters(initialFilterState);
    setSearchTerm("");
  };

  useEffect(() => {
    const fetchTours = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("tours")
          .select("*");

        if (error) {
          console.error("Error fetching tours:", error);
        }

        if (data) {
          // Map the database data to our Tour interface
          const mappedTours: Tour[] = data.map(tour => ({
            id: tour.id,
            title: tour.title || "",
            name: tour.title || "", // Using title as name if not provided
            description: tour.description || "",
            image_url: tour.image_url || "",
            price: tour.price || 0,
            duration: tour.duration || "",
            difficulty: (tour.difficulty as "easy" | "moderate" | "challenging") || "moderate",
            category: tour.type || "cultural", // Using type as category if not provided
            city: "zurich", // Default city
            location: "Suiza", // Default location
            features: tour.features || [],
            max_people: tour.max_people,
            rating: tour.rating,
            reviewsCount: tour.reviews_count,
            type: tour.type,
            available_dates: tour.available_dates,
            created_at: tour.created_at,
            detailed_description: tour.detailed_description,
            updated_at: tour.updated_at
          }));

          setTours(mappedTours);
          setFilteredTours(mappedTours);
          setTotalTours(mappedTours.length);
        }
      } catch (error) {
        console.error("Failed to fetch tours:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  useEffect(() => {
    let results = tours;

    if (searchTerm) {
      results = results.filter((tour) =>
        tour.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filters.category !== "all") {
      results = results.filter((tour) => tour.category === filters.category);
    }

    if (filters.city !== "all") {
      results = results.filter((tour) => tour.city === filters.city);
    }

    if (filters.difficulty !== "all") {
      results = results.filter((tour) => tour.difficulty === filters.difficulty);
    }

    results = results.filter(
      (tour) => tour.price >= filters.priceRange[0] && tour.price <= filters.priceRange[1]
    );

    setFilteredTours(results);
  }, [tours, searchTerm, filters]);
  
  return (
    <>
      <Helmet>
        <title>Tours en Suiza | Descubre Suiza</title>
        <meta name="description" content="Descubre nuestros tours exclusivos por Suiza: Visita Zúrich, los Alpes Suizos, Appenzell y más. Tours personalizados y en grupo por Suiza." />
        <meta name="keywords" content="tours suiza, viaje suiza, tour zurich, alpes suizos, turismo suiza" />
      </Helmet>
      
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div className="flex-1 min-w-0">
            <h2 className="text-3xl font-extrabold leading-tight text-gray-900">
              Explora Nuestros Tours
            </h2>
            <p className="mt-2 text-lg text-gray-600">
              Descubre experiencias únicas en Suiza.
            </p>
          </div>
          <div className="mt-4 flex md:mt-0">
            <TourSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <Button
              onClick={() => setFilterOpen(!filterOpen)}
              className="ml-3 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <Filter className="mr-2 h-5 w-5" aria-hidden="true" />
              Filtros
            </Button>
          </div>
        </div>

        {filterOpen && (
          <TourFilters
            filters={filters}
            setFilters={setFilters}
            tourCategories={tourCategories}
            tourCities={tourCities}
            tourDifficulties={tourDifficulties}
          />
        )}

        {filteredTours.length > 0 ? (
          <ToursList 
            tours={filteredTours}
            loading={loading}
            totalTours={totalTours}
            container={container}
            item={item}
            tourPrices={tourPrices}
            resetFilters={resetFilters}
          />
        ) : (
          <div className="text-center">
            <p className="text-lg text-gray-600">
              No se encontraron tours con los criterios de búsqueda.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default ToursPage;
