
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function TopNav({ className, textColor = "text-black" }: { className?: string, textColor?: string }) {
  return (
    <nav className={cn("flex items-center space-x-4 lg:space-x-6", className)}>
      <Link 
        to="/sobre-nosotros" 
        className={cn("text-sm font-medium transition-colors hover:text-red-600", textColor)}
      >
        Sobre Nosotros
      </Link>
      <Link 
        to="/contacto" 
        className={cn("text-sm font-medium transition-colors hover:text-red-600", textColor)}
      >
        Contacto
      </Link>
      <Link 
        to="/faq" 
        className={cn("text-sm font-medium transition-colors hover:text-red-600", textColor)}
      >
        FAQ
      </Link>
    </nav>
  );
}
