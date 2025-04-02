
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, User, Globe } from "lucide-react";
import Logo from "./Logo";
import { MainNav } from "./MainNav";

const TopNav = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white bg-opacity-90 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Logo />
            <div className="hidden lg:ml-10 lg:block">
              <MainNav />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex"
              aria-label="Language"
            >
              <Globe className="h-5 w-5" />
              <span className="ml-1">ES</span>
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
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
