
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import LanguageSelector from "@/components/navigation/LanguageSelector";
import { MainNav } from "@/components/MainNav";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "react-router-dom";
import { useTranslation } from "@/context/LanguageContext";
import { TopNav } from "./navigation/TopNav";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const isHomePage = location.pathname === "/" || location.pathname === "/en";
  
  const { t, currentLanguage } = useTranslation();

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if should hide or show header based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false); // Scrolling down & beyond threshold
      } else {
        setIsVisible(true); // Scrolling up or at top
      }
      
      // Set scrolled state for styling changes
      setIsScrolled(currentScrollY > 10);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

  // Generate home link based on current language
  const homeLink = currentLanguage === 'es' ? '/' : `/${currentLanguage}`;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-gray-100 shadow-sm",
        isScrolled ? "py-2" : "py-3 md:py-4",
        isVisible ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="container px-4 md:px-6 lg:px-8 mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link 
              to={homeLink} 
              className="flex items-center" 
              title={t.common.siteTitle}
            >
              <img
                src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png"
                alt={t.common.siteTitle}
                className={cn(
                  "h-auto transition-all duration-300",
                  isScrolled ? "w-28 md:w-32" : "w-32 md:w-40"
                )}
              />
            </Link>
            <div className="hidden lg:flex ml-6">
              <MainNav />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex">
              <TopNav isHomePage={isHomePage} isScrolled={isScrolled} />
            </div>
            
            <div className="flex items-center gap-3">
              <LanguageSelector isHomePage={isHomePage} isScrolled={isScrolled} />
              
              <Separator orientation="vertical" className="h-6" />
              
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-700"
                      title={currentLanguage === 'es' ? 'Menú' : 'Menu'}
                    >
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-screen max-w-xs">
                    <nav className="flex flex-col gap-4 mt-8">
                      <Link 
                        to={homeLink} 
                        className="text-lg font-medium hover:text-red-600 transition-colors"
                      >
                        {t.common.navigation.home}
                      </Link>
                      <Link 
                        to={currentLanguage === 'es' ? "/tours" : "/en/tours"} 
                        className="text-lg font-medium hover:text-red-600 transition-colors"
                      >
                        {t.common.navigation.tours}
                      </Link>
                      <Link 
                        to={currentLanguage === 'es' ? "/sobre-nosotros" : "/en/about-us"} 
                        className="text-lg font-medium hover:text-red-600 transition-colors"
                      >
                        {t.common.navigation.about}
                      </Link>
                      <Link 
                        to={currentLanguage === 'es' ? "/nuestro-equipo" : "/en/our-team"} 
                        className="text-lg font-medium hover:text-red-600 transition-colors"
                      >
                        {t.common.navigation.team}
                      </Link>
                      <Link 
                        to={currentLanguage === 'es' ? "/contacto" : "/en/contact"} 
                        className="text-lg font-medium hover:text-red-600 transition-colors"
                      >
                        {t.common.navigation.contact}
                      </Link>
                    </nav>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
