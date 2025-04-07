
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  TooltipProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface UserMenuProps {
  user: any | null;
  onSignOut: () => void;
  onLoginClick: () => void;
  isScrolled: boolean;
  isHomePage: boolean;
}

const UserMenu = ({ user, onSignOut, onLoginClick, isScrolled, isHomePage }: UserMenuProps) => {
  const navigate = useNavigate();
  
  return (
    <>
      {user ? (
        <div className="relative group">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost"
                  size="icon" 
                  className={cn(
                    "flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors",
                    isScrolled || !isHomePage
                      ? "text-gray-700 hover:text-red-600" 
                      : "text-black hover:text-white/80"
                  )}
                  onClick={() => navigate('/dashboard')}
                  aria-label="Mi cuenta"
                >
                  <User className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Mi cuenta</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
            <button 
              onClick={() => navigate('/dashboard')} 
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Dashboard
            </button>
            <button 
              onClick={() => navigate('/mis-reservas')} 
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Mis Reservas
            </button>
            <button 
              onClick={onSignOut} 
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      ) : (
        <Button 
          variant="ghost" 
          size="icon"
          className="rounded-full"
          onClick={onLoginClick}
          aria-label="Iniciar sesión"
        >
          <User className="h-5 w-5" />
        </Button>
      )}
    </>
  );
};

export default UserMenu;
