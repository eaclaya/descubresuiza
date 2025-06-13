import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToursList } from "./components/ToursList";
import { TourHero } from "./components/TourHero";
import { ToursCTA } from "./components/ToursCTA";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AdvancedSearchBar } from "./components/AdvancedSearchBar";
import { FilterPanel } from "./components/FilterPanel";
import { ActiveFilters } from "./components/ActiveFilters";
import { useTourData } from "./hooks/useToursData";
import { useAdvancedTourSearch } from "./hooks/useAdvancedTourSearch";
import { useTranslation } from "react-i18next";
import { useState } from "react";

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
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  
  // Fetch de datos de tours
  const { tours, loading, tourPrices } = useTourData();
  
  // Advanced search and filtering
  const {
    filters,
    filteredTours,
    filterOptions,
    updateFilter,
    resetFilters,
    hasActiveFilters,
    activeFiltersCount
  } = useAdvancedTourSearch(tours);

  // Variantes para animación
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const { t } = useTranslation();

  const handleRemoveFilter = (filterType: string, value?: string) => {
    if (filterType === 'searchTerm') {
      updateFilter('searchTerm', '');
    } else if (filterType === 'priceRange') {
      updateFilter('priceRange', [0, 3000] as [number, number]);
    } else if (value) {
      const currentValues = filters[filterType as keyof typeof filters] as string[];
      const newValues = currentValues.filter(v => v !== value);
      updateFilter(filterType as keyof typeof filters, newValues);
    }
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
        {/* Hero section */}
        <TourHero 
          title={t('toursPage.heroTitle', 'Tours en Suiza')}
          subtitle={t('toursPage.heroSubtitle', 'Descubre la belleza de Suiza con nuestros tours guiados por expertos locales')}
          bgImageUrl="/lovable-uploads/b8166db4-df4e-43c0-9d6b-d255eec6d03d.png"
        />
        
        {/* Enhanced search and filters section */}
        <section className="bg-white py-6 sticky top-[64px] z-30 border-b shadow-sm">
          <div className="container mx-auto px-4">
            <div className="space-y-4">
              {/* Search bar and sort */}
              <div className="flex flex-col md:flex-row gap-4">
                <AdvancedSearchBar
                  searchTerm={filters.searchTerm}
                  onSearchChange={(value) => updateFilter('searchTerm', value)}
                  onFiltersToggle={() => setIsFilterPanelOpen(true)}
                  activeFiltersCount={activeFiltersCount}
                  hasActiveFilters={hasActiveFilters}
                  onClearSearch={() => updateFilter('searchTerm', '')}
                />
                
                <div className="w-full md:w-48">
                  <Select value={filters.sortBy} onValueChange={(value) => updateFilter('sortBy', value)}>
                    <SelectTrigger className="w-full h-12">
                      <SelectValue placeholder={t('tours.filter.sort.label')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recommended">{t('tours.filter.sort.recommended')}</SelectItem>
                      <SelectItem value="price_asc">{t('tours.filter.sort.priceAsc')}</SelectItem>
                      <SelectItem value="price_desc">{t('tours.filter.sort.priceDesc')}</SelectItem>
                      <SelectItem value="rating">{t('tours.filter.sort.rating')}</SelectItem>
                      <SelectItem value="duration">{t('tours.filter.sort.duration')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Active filters */}
              <ActiveFilters
                filters={filters}
                onRemoveFilter={handleRemoveFilter}
                onClearAll={resetFilters}
              />
            </div>
          </div>
        </section>
        
        {/* Tours list section */}
        <section id="tours-section" className="py-12 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <Tabs defaultValue="all" className="w-full">
                <div className="flex justify-center mb-8">
                  <TabsList className="bg-white shadow-md rounded-full p-1">
                    <TabsTrigger value="all" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white">
                      {t('tours.tabs.all')}
                    </TabsTrigger>
                    <TabsTrigger value="grupal" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white">
                      {t('tours.tabs.group')}
                    </TabsTrigger>
                    <TabsTrigger value="privado" className="rounded-full data-[state=active]:bg-red-600 data-[state=active]:text-white">
                      {t('tours.tabs.private')}
                    </TabsTrigger>
                  </TabsList>
                </div>
                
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
            </div>
          </div>
        </section>
        
        {/* CTA section */}
        <ToursCTA />
      </main>
      
      {/* Filter Panel */}
      <FilterPanel
        isOpen={isFilterPanelOpen}
        onClose={() => setIsFilterPanelOpen(false)}
        filters={filters}
        filterOptions={filterOptions}
        onFilterChange={updateFilter}
        onResetFilters={resetFilters}
        activeFiltersCount={activeFiltersCount}
      />
      
      <Footer />
    </div>
  );
};

export default Tours;
