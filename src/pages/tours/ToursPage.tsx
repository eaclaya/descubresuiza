
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToursList } from "./components/ToursList";
import { TourFilters } from "./components/TourFilters";
import { TourSearch } from "./components/TourSearch";
import { TourHero } from "./components/TourHero";
import { ToursCTA } from "./components/ToursCTA";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTourData } from "./hooks/useToursData";
import { useTourFilters } from "./hooks/useTourFilters";
import { motion } from "framer-motion";

// Tipos
export interface Tour {
  id: string;
  title: string;
  description: string;
  price: number;
  regularPrice?: number;
  duration: string;
  features: string[];
  image_url: string;
  images?: string[];
  type?: string;
  max_people?: number;
  rating?: number;
  reviewsCount?: number;
  location?: string;
}

export interface TourPlans {
  [tourId: string]: {
    group: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
}

const Tours = () => {
  // Fetch de datos de tours
  const { tours, loading, tourPrices } = useTourData();
  
  // Filtrado de tours
  const {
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
  } = useTourFilters(tours);

  // Variantes para animación
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Tours en Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Explora nuestra selección de tours privados y grupales en Suiza. Visita Zúrich, los Alpes Suizos, Appenzell y descubre experiencias personalizadas con guías locales expertos." 
        />
        <meta 
          name="keywords" 
          content="tours suiza, excursiones suiza, visitar zurich, alpes suizos, tours privados, tours grupales, tours personalizados" 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        {/* Hero section con una imagen más impactante y diseño mejorado */}
        <TourHero 
          title="Descubre Suiza con Nuestros Tours Exclusivos" 
          subtitle="Experiencias auténticas guiadas por expertos locales"
          bgImageUrl="/lovable-uploads/0144ba8f-beb1-41a5-b5aa-1467c44360b0.png"
        />
        
        {/* Search and filters section con diseño mejorado */}
        <section className="bg-white py-4 sticky top-[64px] z-30 border-b shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Buscador */}
              <TourSearch 
                searchTerm={searchTerm} 
                setSearchTerm={setSearchTerm} 
              />
              
              <div className="flex gap-2">
                {/* Ordenamiento */}
                <div className="w-full md:w-48">
                  <Select value={sortOrder} onValueChange={setSortOrder}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Ordenar por" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recommended">Recomendados</SelectItem>
                      <SelectItem value="price_asc">Precio: menor a mayor</SelectItem>
                      <SelectItem value="price_desc">Precio: mayor a menor</SelectItem>
                      <SelectItem value="rating">Mejor valorados</SelectItem>
                      <SelectItem value="duration">Duración</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Filtros */}
                <TourFilters 
                  selectedLocations={selectedLocations}
                  selectedDurations={selectedDurations}
                  priceRange={priceRange}
                  locations={locations}
                  durations={durations}
                  searchTerm={searchTerm}
                  handleLocationChange={handleLocationChange}
                  handleDurationChange={handleDurationChange}
                  hasActiveFilters={hasActiveFilters}
                  resetFilters={resetFilters}
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Tours list section con un diseño visual más atractivo */}
        <section id="tours-section" className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="flex justify-center mb-8">
                  <TabsList className="bg-white shadow-md rounded-full overflow-hidden p-1">
                    <TabsTrigger value="all" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white px-6">Todos los Tours</TabsTrigger>
                    <TabsTrigger value="grupal" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white px-6">Tours Grupales</TabsTrigger>
                    <TabsTrigger value="privado" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white px-6">Tours Privados</TabsTrigger>
                  </TabsList>
                </div>
                
                {/* Todos los tours */}
                <TabsContent value="all" className="mt-0">
                  <ToursList 
                    loading={loading}
                    tours={filteredTours}
                    totalTours={tours.length}
                    container={container}
                    item={item}
                    tourPrices={tourPrices}
                    resetFilters={resetFilters}
                  />
                </TabsContent>
                
                {/* Tours grupales */}
                <TabsContent value="grupal" className="mt-0">
                  <ToursList 
                    loading={loading}
                    tours={filteredTours.filter(tour => tour.type === 'grupal')}
                    totalTours={tours.filter(tour => tour.type === 'grupal').length}
                    container={container}
                    item={item}
                    tourPrices={tourPrices}
                    resetFilters={resetFilters}
                    showTotal={false}
                  />
                </TabsContent>
                
                {/* Tours privados */}
                <TabsContent value="privado" className="mt-0">
                  <ToursList 
                    loading={loading}
                    tours={filteredTours.filter(tour => tour.type === 'privado')}
                    totalTours={tours.filter(tour => tour.type === 'privado').length}
                    container={container}
                    item={item}
                    tourPrices={tourPrices}
                    resetFilters={resetFilters}
                    showTotal={false}
                  />
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </section>
        
        {/* CTA section con diseño mejorado */}
        <ToursCTA />
      </main>
      
      <Footer />
    </div>
  );
};

export default Tours;
