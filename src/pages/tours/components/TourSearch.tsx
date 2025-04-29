
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/contexts/TranslationContext";

interface TourSearchProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

export const TourSearch = ({ searchTerm, setSearchTerm }: TourSearchProps) => {
  const { t } = useTranslation();

  return (
    <div className="relative flex-grow">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
      <Input 
        placeholder={t('tours.search')}
        className="pl-9"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {searchTerm && (
        <button 
          onClick={() => setSearchTerm('')}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};
