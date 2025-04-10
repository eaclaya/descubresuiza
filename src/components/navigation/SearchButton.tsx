
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchButtonProps {
  onClick: () => void;
  isOpen: boolean;
  iconColor: string;
}

const SearchButton = ({ onClick, isOpen, iconColor }: SearchButtonProps) => {
  return (
    <button 
      onClick={onClick} 
      className={cn(
        "p-2 rounded-full transition-colors hover:bg-gray-100/20",
        iconColor, "hover:text-red-600"
      )} 
      aria-label={isOpen ? "Cerrar búsqueda" : "Buscar"} 
      aria-expanded={isOpen}
    >
      <Search className={cn("h-5 w-5", iconColor)} />
    </button>
  );
};

export default SearchButton;
