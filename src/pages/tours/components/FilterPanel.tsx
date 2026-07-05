
import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    locations: string[];
    durations: string[];
    priceRange: [number, number];
    features: string[];
    tourTypes: string[];
  };
  filterOptions: {
    locations: string[];
    durations: string[];
    features: string[];
    tourTypes: string[];
  };
  onFilterChange: (filterType: string, value: any) => void;
  onResetFilters: () => void;
  activeFiltersCount: number;
}

export const FilterPanel = ({
  isOpen,
  onClose,
  filters,
  filterOptions,
  onFilterChange,
  onResetFilters,
  activeFiltersCount
}: FilterPanelProps) => {
  const { t } = useTranslation();

  const handleCheckboxChange = (filterType: string, value: string, checked: boolean) => {
    const currentValues = filters[filterType as keyof typeof filters] as string[];
    const newValues = checked
      ? [...currentValues, value]
      : currentValues.filter(v => v !== value);
    onFilterChange(filterType, newValues);
  };

  const handlePriceRangeChange = (value: number[]) => {
    onFilterChange('priceRange', [value[0], value[1]] as [number, number]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40"
            onClick={onClose}
          />
          
          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-gray-50">
              <h3 className="text-lg font-semibold">{t('tours.filters.advancedTitle', 'Filtros avanzados')}</h3>
              <div className="flex items-center gap-2">
                {activeFiltersCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onResetFilters}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <RotateCcw className="h-4 w-4 mr-1" />
                    {t('tours.filters.clear', 'Limpiar')}
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-6">
                {/* Tour Types */}
                {filterOptions.tourTypes.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-3">{t('tours.filters.tourType', 'Tipo de tour')}</h4>
                    <div className="space-y-2">
                      {filterOptions.tourTypes.map(type => (
                        <div key={type} className="flex items-center space-x-2">
                          <Checkbox
                            id={`type-${type}`}
                            checked={filters.tourTypes.includes(type)}
                            onCheckedChange={(checked) => 
                              handleCheckboxChange('tourTypes', type, checked as boolean)
                            }
                          />
                          <Label htmlFor={`type-${type}`} className="cursor-pointer capitalize">
                            {type}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Separator />

                {/* Locations */}
                <div>
                  <h4 className="font-medium mb-3">{t('tours.filters.locationsTitle', 'Destinos')}</h4>
                  <div className="space-y-2">
                    {filterOptions.locations.map(location => (
                      <div key={location} className="flex items-center space-x-2">
                        <Checkbox
                          id={`location-${location}`}
                          checked={filters.locations.includes(location)}
                          onCheckedChange={(checked) => 
                            handleCheckboxChange('locations', location, checked as boolean)
                          }
                        />
                        <Label htmlFor={`location-${location}`} className="cursor-pointer">
                          {location}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Duration */}
                <div>
                  <h4 className="font-medium mb-3">{t('tours.filters.durationTitle', 'Duración')}</h4>
                  <div className="space-y-2">
                    {filterOptions.durations.map(duration => (
                      <div key={duration} className="flex items-center space-x-2">
                        <Checkbox
                          id={`duration-${duration}`}
                          checked={filters.durations.includes(duration)}
                          onCheckedChange={(checked) => 
                            handleCheckboxChange('durations', duration, checked as boolean)
                          }
                        />
                        <Label htmlFor={`duration-${duration}`} className="cursor-pointer">
                          {duration}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Price Range */}
                <div>
                  <h4 className="font-medium mb-3">{t('tours.filters.priceRangeTitle', 'Rango de precio')}</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{filters.priceRange[0]} CHF</span>
                      <span>{filters.priceRange[1]} CHF</span>
                    </div>
                    <Slider
                      value={filters.priceRange}
                      onValueChange={handlePriceRangeChange}
                      max={3000}
                      min={0}
                      step={50}
                      className="w-full"
                    />
                  </div>
                </div>

                <Separator />

                {/* Features */}
                {filterOptions.features.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-3">{t('tours.filters.featuresTitle', 'Características')}</h4>
                    <div className="space-y-2">
                      {filterOptions.features.slice(0, 10).map(feature => (
                        <div key={feature} className="flex items-center space-x-2">
                          <Checkbox
                            id={`feature-${feature}`}
                            checked={filters.features.includes(feature)}
                            onCheckedChange={(checked) => 
                              handleCheckboxChange('features', feature, checked as boolean)
                            }
                          />
                          <Label htmlFor={`feature-${feature}`} className="cursor-pointer text-sm">
                            {feature}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="p-4 border-t bg-gray-50">
              <Button
                onClick={onClose}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                {t('tours.filters.applyWithCount', { count: activeFiltersCount, defaultValue: `Aplicar filtros (${activeFiltersCount})` })}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
