
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";

interface TourSearchProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

export const TourSearch = ({ searchTerm, setSearchTerm }: TourSearchProps) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/busqueda?q=${encodeURIComponent(searchTerm)}`);
    }
  };
  
  return (
    <form className="relative flex-grow" onSubmit={handleSubmit}>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
      <Input 
        placeholder={t('tours.filter.search')}
        className="pl-9"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {searchTerm && (
        <button 
          type="button"
          onClick={() => setSearchTerm('')}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </form>
  );
};
