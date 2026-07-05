
import React from 'react';
import { X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface ActiveFiltersProps {
  filters: {
    searchTerm: string;
    locations: string[];
    durations: string[];
    features: string[];
    tourTypes: string[];
    priceRange: [number, number];
  };
  onRemoveFilter: (filterType: string, value?: string) => void;
  onClearAll: () => void;
}

export const ActiveFilters = ({ filters, onRemoveFilter, onClearAll }: ActiveFiltersProps) => {
  const { t } = useTranslation();
  const hasFilters = filters.searchTerm.trim() !== '' ||
                    filters.locations.length > 0 ||
                    filters.durations.length > 0 ||
                    filters.features.length > 0 ||
                    filters.tourTypes.length > 0 ||
                    filters.priceRange[0] > 0 ||
                    filters.priceRange[1] < 3000;

  if (!hasFilters) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap items-center gap-2 py-3"
    >
      <span className="text-sm text-gray-600 font-medium">{t('tours.filters.activeLabel', 'Filtros activos:')}</span>
      
      <AnimatePresence>
        {/* Search term */}
        {filters.searchTerm.trim() && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Badge variant="secondary" className="flex items-center gap-1 bg-red-50 text-red-700 border-red-200">
              "{filters.searchTerm}"
              <X 
                className="h-3 w-3 cursor-pointer hover:text-red-900" 
                onClick={() => onRemoveFilter('searchTerm')}
              />
            </Badge>
          </motion.div>
        )}

        {/* Tour types */}
        {filters.tourTypes.map(type => (
          <motion.div
            key={`type-${type}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Badge variant="secondary" className="flex items-center gap-1">
              {type === 'grupal' ? t('tours.groupTour', 'Tour Grupal') : type === 'privado' ? t('tours.privateTour', 'Tour Privado') : `${t('tours.filter.typeLabel', 'Tour')} ${type}`}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => onRemoveFilter('tourTypes', type)}
              />
            </Badge>
          </motion.div>
        ))}

        {/* Locations */}
        {filters.locations.map(location => (
          <motion.div
            key={`location-${location}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Badge variant="secondary" className="flex items-center gap-1">
              📍 {location}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => onRemoveFilter('locations', location)}
              />
            </Badge>
          </motion.div>
        ))}

        {/* Durations */}
        {filters.durations.map(duration => (
          <motion.div
            key={`duration-${duration}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Badge variant="secondary" className="flex items-center gap-1">
              ⏱️ {duration}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => onRemoveFilter('durations', duration)}
              />
            </Badge>
          </motion.div>
        ))}

        {/* Features */}
        {filters.features.slice(0, 3).map(feature => (
          <motion.div
            key={`feature-${feature}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Badge variant="secondary" className="flex items-center gap-1">
              ✨ {feature}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => onRemoveFilter('features', feature)}
              />
            </Badge>
          </motion.div>
        ))}

        {/* Show more features badge */}
        {filters.features.length > 3 && (
          <Badge variant="outline" className="text-xs">
            +{filters.features.length - 3} {t('common.more', 'más')}
          </Badge>
        )}

        {/* Price range */}
        {(filters.priceRange[0] > 0 || filters.priceRange[1] < 3000) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Badge variant="secondary" className="flex items-center gap-1">
              💰 {filters.priceRange[0]} - {filters.priceRange[1]} CHF
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => onRemoveFilter('priceRange')}
              />
            </Badge>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        variant="ghost"
        size="sm"
        onClick={onClearAll}
        className="text-red-600 hover:text-red-700 hover:bg-red-50"
      >
        {t('tours.filters.reset', 'Limpiar todo')}
      </Button>
    </motion.div>
  );
};
