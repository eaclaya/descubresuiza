
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, User, Globe } from "lucide-react";
import Logo from "./Logo";
import { MainNav } from "./MainNav";
import { cn } from "@/lib/utils";

const TopNav = () => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 70) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled 
        ? "bg-white border-b shadow-sm" 
        : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Logo />
            <div className="hidden lg:ml-10 lg:block">
              <MainNav className={scrolled ? "text-gray-700" : "text-white"} />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hidden sm:flex",
                scrolled ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
              )}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hidden sm:flex",
                scrolled ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
              )}
              aria-label="Language"
            >
              <Globe className="h-5 w-5" />
              <span className="ml-1">ES</span>
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                scrolled ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
              )}
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                scrolled ? "text-gray-700 hover:text-red-600" : "text-white hover:text-white/80"
              )}
              aria-label="User account"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
