
import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface AdvancedSearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onFiltersToggle: () => void;
  activeFiltersCount: number;
  hasActiveFilters: boolean;
  onClearSearch: () => void;
}

export const AdvancedSearchBar = ({
  searchTerm,
  onSearchChange,
  onFiltersToggle,
  activeFiltersCount,
  hasActiveFilters,
  onClearSearch
}: AdvancedSearchBarProps) => {
  const { t } = useTranslation();

  return (
    <div className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <Input
          placeholder={t('tours.search.placeholder', 'Buscar tours, destinos, actividades...')}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-11 pr-24 h-12 text-base border-2 border-gray-200 focus:border-red-500 rounded-xl"
        />
        
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
          <AnimatePresence>
            {searchTerm && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={onClearSearch}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                aria-label={t('common.clearSearch', 'Limpiar búsqueda')}
              >
                <X className="h-4 w-4 text-gray-400" />
              </motion.button>
            )}
          </AnimatePresence>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onFiltersToggle}
            className="relative h-8 px-3 border-gray-300 hover:border-red-400"
          >
            <SlidersHorizontal className="h-4 w-4 mr-1" />
            {t('tours.filtersButton', 'Filtros')}
            {activeFiltersCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-red-600 text-white text-xs">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
