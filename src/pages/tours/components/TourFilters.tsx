
import React from 'react';
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Dispatch, SetStateAction } from 'react';

export interface FilterState {
  category: string;
  city: string;
  difficulty: string;
  priceRange: [number, number];
}

export interface TourFiltersProps {
  filters: FilterState;
  setFilters: Dispatch<SetStateAction<FilterState>>;
  tourCategories: { value: string; label: string }[];
  tourCities: { value: string; label: string }[];
  tourDifficulties: { value: string; label: string }[];
}

const TourFilters: React.FC<TourFiltersProps> = ({ 
  filters, 
  setFilters,
  tourCategories,
  tourCities,
  tourDifficulties
}) => {
  const handlePriceChange = (value: number[]) => {
    setFilters(prev => ({ ...prev, priceRange: [value[0], value[1]] }));
  };

  const handleSelectChange = (key: keyof Omit<FilterState, 'priceRange'>, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border mb-8 grid grid-cols-1 md:grid-cols-4 gap-6">
      <div>
        <Label htmlFor="category-filter">Categoría</Label>
        <Select 
          value={filters.category} 
          onValueChange={(value) => handleSelectChange('category', value)}
        >
          <SelectTrigger id="category-filter" className="w-full">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            {tourCategories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="city-filter">Ciudad</Label>
        <Select 
          value={filters.city} 
          onValueChange={(value) => handleSelectChange('city', value)}
        >
          <SelectTrigger id="city-filter" className="w-full">
            <SelectValue placeholder="Ciudad" />
          </SelectTrigger>
          <SelectContent>
            {tourCities.map((city) => (
              <SelectItem key={city.value} value={city.value}>
                {city.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="difficulty-filter">Dificultad</Label>
        <Select 
          value={filters.difficulty} 
          onValueChange={(value) => handleSelectChange('difficulty', value)}
        >
          <SelectTrigger id="difficulty-filter" className="w-full">
            <SelectValue placeholder="Dificultad" />
          </SelectTrigger>
          <SelectContent>
            {tourDifficulties.map((difficulty) => (
              <SelectItem key={difficulty.value} value={difficulty.value}>
                {difficulty.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="mb-2 block">Rango de precio (CHF)</Label>
        <div className="pt-4">
          <Slider
            defaultValue={[filters.priceRange[0], filters.priceRange[1]]}
            max={2000}
            step={10}
            onValueChange={handlePriceChange}
            className="mb-2"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>CHF {filters.priceRange[0]}</span>
            <span>CHF {filters.priceRange[1]}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourFilters;
