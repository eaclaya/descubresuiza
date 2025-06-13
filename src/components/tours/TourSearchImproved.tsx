
import React, { useState, useCallback, useMemo } from 'react';
import { Search, Filter, X, MapPin, Calendar, Users, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useDebounce } from '@/hooks/useDebounce';
import { motion, AnimatePresence } from 'framer-motion';

interface TourSearchFilters {
  search: string;
  location: string;
  priceRange: [number, number];
  duration: string;
  maxPeople: number;
  features: string[];
}

interface TourSearchImprovedProps {
  onFiltersChange: (filters: TourSearchFilters) => void;
  initialFilters?: Partial<TourSearchFilters>;
}

const TourSearchImproved: React.FC<TourSearchImprovedProps> = ({
  onFiltersChange,
  initialFilters = {}
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<TourSearchFilters>({
    search: '',
    location: '',
    priceRange: [0, 1000],
    duration: '',
    maxPeople: 1,
    features: [],
    ...initialFilters
  });

  const debouncedSearch = useDebounce(filters.search, 300);

  const availableFeatures = [
    'Guía profesional',
    'Transporte incluido',
    'Comida incluida',
    'Fotografía profesional',
    'Grupos pequeños',
    'Actividad familiar',
    'Todo incluido'
  ];

  const updateFilter = useCallback((key: keyof TourSearchFilters, value: any) => {
    setFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      return newFilters;
    });
  }, []);

  // Trigger callback when filters change
  React.useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.location) count++;
    if (filters.duration) count++;
    if (filters.maxPeople > 1) count++;
    if (filters.features.length > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) count++;
    return count;
  }, [filters]);

  const clearAllFilters = () => {
    setFilters({
      search: '',
      location: '',
      priceRange: [0, 1000],
      duration: '',
      maxPeople: 1,
      features: []
    });
  };

  const toggleFeature = (feature: string) => {
    updateFilter('features', 
      filters.features.includes(feature)
        ? filters.features.filter(f => f !== feature)
        : [...filters.features, feature]
    );
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar tours, destinos, actividades..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant={isFilterOpen ? "default" : "outline"}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filtros
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Filters */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Filtros avanzados</h3>
                  <div className="flex items-center gap-2">
                    {activeFiltersCount > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearAllFilters}
                        className="text-red-600 hover:text-red-700"
                      >
                        Limpiar todo
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsFilterOpen(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Location Filter */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <MapPin className="h-4 w-4" />
                      Destino
                    </label>
                    <Input
                      placeholder="Ej: Zurich, Alpes..."
                      value={filters.location}
                      onChange={(e) => updateFilter('location', e.target.value)}
                    />
                  </div>

                  {/* Duration Filter */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <Calendar className="h-4 w-4" />
                      Duración
                    </label>
                    <select
                      value={filters.duration}
                      onChange={(e) => updateFilter('duration', e.target.value)}
                      className="w-full p-2 border rounded-md"
                    >
                      <option value="">Cualquier duración</option>
                      <option value="half-day">Medio día (2-4 horas)</option>
                      <option value="full-day">Día completo (6-8 horas)</option>
                      <option value="multi-day">Varios días</option>
                    </select>
                  </div>

                  {/* Group Size Filter */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <Users className="h-4 w-4" />
                      Máximo de personas
                    </label>
                    <Input
                      type="number"
                      min="1"
                      max="50"
                      value={filters.maxPeople}
                      onChange={(e) => updateFilter('maxPeople', parseInt(e.target.value) || 1)}
                    />
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Features Filter */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Características incluidas</label>
                  <div className="flex flex-wrap gap-2">
                    {availableFeatures.map((feature) => (
                      <Badge
                        key={feature}
                        variant={filters.features.includes(feature) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-red-50 hover:border-red-200"
                        onClick={() => toggleFeature(feature)}
                      >
                        {feature}
                        {filters.features.includes(feature) && (
                          <X className="h-3 w-3 ml-1" />
                        )}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Price Range Filter */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <DollarSign className="h-4 w-4" />
                    Rango de precio (CHF)
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <Input
                        type="number"
                        placeholder="Desde"
                        value={filters.priceRange[0]}
                        onChange={(e) => updateFilter('priceRange', [parseInt(e.target.value) || 0, filters.priceRange[1]])}
                      />
                    </div>
                    <span className="text-gray-500">-</span>
                    <div className="flex-1">
                      <Input
                        type="number"
                        placeholder="Hasta"
                        value={filters.priceRange[1]}
                        onChange={(e) => updateFilter('priceRange', [filters.priceRange[0], parseInt(e.target.value) || 1000])}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Filters Display */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.location && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {filters.location}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => updateFilter('location', '')}
              />
            </Badge>
          )}
          {filters.duration && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {filters.duration}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => updateFilter('duration', '')}
              />
            </Badge>
          )}
          {filters.features.map(feature => (
            <Badge key={feature} variant="secondary" className="flex items-center gap-1">
              {feature}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => toggleFeature(feature)}
              />
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

export default TourSearchImproved;
