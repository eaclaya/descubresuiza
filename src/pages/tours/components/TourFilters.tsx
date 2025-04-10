
import { Sliders } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetFooter,
} from "@/components/ui/sheet";

interface TourFiltersProps {
  selectedLocations: string[];
  selectedDurations: string[];
  priceRange: [number, number];
  locations: string[];
  durations: string[];
  searchTerm: string;
  handleLocationChange: (location: string) => void;
  handleDurationChange: (duration: string) => void;
  hasActiveFilters: boolean;
  resetFilters: () => void;
}

export const TourFilters = ({
  selectedLocations,
  selectedDurations,
  priceRange,
  locations,
  durations,
  searchTerm,
  handleLocationChange,
  handleDurationChange,
  hasActiveFilters,
  resetFilters
}: TourFiltersProps) => {
  const activeFiltersCount = 
    selectedLocations.length + 
    selectedDurations.length + 
    (priceRange[0] > 0 || priceRange[1] < 3000 ? 1 : 0) + 
    (searchTerm.trim() !== "" ? 1 : 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2 relative">
          <Sliders className="h-4 w-4" />
          Filtros
          {hasActiveFilters && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white rounded-full text-xs flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filtrar Tours</SheetTitle>
          <SheetDescription>
            Ajusta tus preferencias para encontrar el tour perfecto.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <ScrollArea className="h-[70vh]">
            <div className="space-y-6 pr-4">
              {/* Filtro por ubicación */}
              <div>
                <h3 className="text-lg font-medium mb-3">Ubicación</h3>
                <div className="space-y-2">
                  {locations.map(location => (
                    <div key={location} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`location-${location}`} 
                        checked={selectedLocations.includes(location)}
                        onCheckedChange={() => handleLocationChange(location)}
                      />
                      <Label htmlFor={`location-${location}`} className="cursor-pointer">{location}</Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <Separator />
              
              {/* Filtro por duración */}
              <div>
                <h3 className="text-lg font-medium mb-3">Duración</h3>
                <div className="space-y-2">
                  {durations.map(duration => (
                    <div key={duration} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`duration-${duration}`} 
                        checked={selectedDurations.includes(duration)}
                        onCheckedChange={() => handleDurationChange(duration)}
                      />
                      <Label htmlFor={`duration-${duration}`} className="cursor-pointer">{duration}</Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <Separator />
              
              {/* Filtro por rango de precio */}
              <div>
                <h3 className="text-lg font-medium mb-3">Rango de precio</h3>
                <div className="flex items-center justify-between mb-2">
                  <div className="bg-gray-100 px-3 py-1.5 rounded-md border">
                    <span className="font-medium text-gray-800">{priceRange[0]} CHF</span>
                  </div>
                  <span className="text-gray-400">hasta</span>
                  <div className="bg-gray-100 px-3 py-1.5 rounded-md border">
                    <span className="font-medium text-gray-800">{priceRange[1]} CHF</span>
                  </div>
                </div>
                <div className="py-4">
                  {/* Aquí iría un componente Slider que no implementamos por simplicidad */}
                  <p className="text-sm text-gray-500 italic">
                    Nota: En esta versión demostrativa, el rango de precio es fijo.
                  </p>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
        <SheetFooter className="flex flex-row justify-between sm:justify-between gap-2 border-t pt-4">
          <Button variant="outline" onClick={resetFilters} className="flex-1">
            Limpiar filtros
          </Button>
          <SheetClose asChild>
            <Button className="flex-1 bg-red-600 hover:bg-red-700">Aplicar filtros</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
