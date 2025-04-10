
import React from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface FilterState {
  category: string;
  city: string;
  difficulty: string;
  priceRange: [number, number];
}

export interface TourFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  tourCategories: { value: string; label: string }[];
  tourCities: { value: string; label: string }[];
  tourDifficulties: { value: string; label: string }[];
}

const TourFilters: React.FC<TourFiltersProps> = ({
  filters,
  setFilters,
  tourCategories,
  tourCities,
  tourDifficulties,
}) => {
  const handleCategoryChange = (value: string) => {
    setFilters((prev) => ({ ...prev, category: value }));
  };

  const handleCityChange = (value: string) => {
    setFilters((prev) => ({ ...prev, city: value }));
  };

  const handleDifficultyChange = (value: string) => {
    setFilters((prev) => ({ ...prev, difficulty: value }));
  };

  const handlePriceChange = (value: [number, number]) => {
    setFilters((prev) => ({ ...prev, priceRange: value }));
  };

  return (
    <div className="bg-white p-4 rounded-lg border mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <div>
        <Label htmlFor="category" className="mb-2 block">Categoría</Label>
        <Select 
          value={filters.category} 
          onValueChange={handleCategoryChange}
        >
          <SelectTrigger id="category" className="w-full">
            <SelectValue placeholder="Selecciona categoría" />
          </SelectTrigger>
          <SelectContent>
            {tourCategories.map((category) => (
              <SelectItem 
                key={category.value} 
                value={category.value}
              >
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="city" className="mb-2 block">Ciudad</Label>
        <Select 
          value={filters.city} 
          onValueChange={handleCityChange}
        >
          <SelectTrigger id="city" className="w-full">
            <SelectValue placeholder="Selecciona ciudad" />
          </SelectTrigger>
          <SelectContent>
            {tourCities.map((city) => (
              <SelectItem 
                key={city.value} 
                value={city.value}
              >
                {city.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="difficulty" className="mb-2 block">Dificultad</Label>
        <Select 
          value={filters.difficulty} 
          onValueChange={handleDifficultyChange}
        >
          <SelectTrigger id="difficulty" className="w-full">
            <SelectValue placeholder="Selecciona dificultad" />
          </SelectTrigger>
          <SelectContent>
            {tourDifficulties.map((difficulty) => (
              <SelectItem 
                key={difficulty.value} 
                value={difficulty.value}
              >
                {difficulty.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="sm:col-span-2">
        <div className="flex justify-between mb-2">
          <Label>Precio (CHF)</Label>
          <span className="text-sm text-gray-500">
            {filters.priceRange[0]} - {filters.priceRange[1]} CHF
          </span>
        </div>
        <Slider
          min={0}
          max={2000}
          step={50}
          value={[filters.priceRange[0], filters.priceRange[1]]}
          onValueChange={(value) => handlePriceChange(value as [number, number])}
          className="my-4"
        />
      </div>
    </div>
  );
};

export default TourFilters;
