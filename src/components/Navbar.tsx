
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a href="#" className="text-xl font-bold text-red-600">
              Descubre Suiza
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            <a href="#features" className="text-sm font-medium text-gray-700 hover:text-red-600">
              Experiencias
            </a>
            <a href="#specs" className="text-sm font-medium text-gray-700 hover:text-red-600">
              Destinos
            </a>
            <a href="#pricing" className="text-sm font-medium text-gray-700 hover:text-red-600">
              Tours
            </a>
            <a href="#reviews" className="text-sm font-medium text-gray-700 hover:text-red-600">
              Testimonios
            </a>
          </nav>
          
          <div className="hidden md:flex">
            <Button className="bg-red-600 text-white hover:bg-red-700">
              Reservar ahora
            </Button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="sr-only">Abrir menu</span>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-b">
            <a href="#features" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
              Experiencias
            </a>
            <a href="#specs" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
              Destinos
            </a>
            <a href="#pricing" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
              Tours
            </a>
            <a href="#reviews" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50">
              Testimonios
            </a>
            <div className="pt-2">
              <Button className="w-full bg-red-600 text-white hover:bg-red-700">
                Reservar ahora
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
