
import React from "react";
import { User } from "@supabase/supabase-js";
import { Link } from "react-router-dom";
import { User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/AuthContext";

interface UserMenuProps {
  user: User | null;
  useWhiteStyle: boolean;
}

const UserMenu: React.FC<UserMenuProps> = ({ user, useWhiteStyle }) => {
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      window.location.href = '/';
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  if (!user) {
    return (
      <Button 
        className="bg-red-600 hover:bg-red-700"
        size="sm"
      >
        <Link to="/login" className="text-white">Iniciar Sesión</Link>
      </Button>
    );
  }

  return (
    <div className="relative group">
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "flex items-center gap-2",
          useWhiteStyle ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
        )}
        aria-label="User account"
      >
        <UserIcon className="h-5 w-5" />
        <span className="hidden md:inline">Mi Cuenta</span>
      </Button>
      
      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 hidden group-hover:block">
        <Link to="/perfil" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
          Mi Perfil
        </Link>
        <Link to="/mis-reservas" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
          Mis Reservas
        </Link>
        {user.user_metadata?.isAdmin && (
          <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            Dashboard
          </Link>
        )}
        <button onClick={handleSignOut} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default UserMenu;
