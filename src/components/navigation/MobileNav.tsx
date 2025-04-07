
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const MobileNav = () => {
  return (
    <div className="lg:hidden bg-white border-t border-gray-200 shadow-md overflow-auto">
      <div className="container mx-auto px-4 py-4">
        <nav className="space-y-1">
          <Link 
            to="/" 
            className="block py-3 px-3 rounded-lg hover:bg-gray-100 text-gray-900 font-medium"
          >
            Inicio
          </Link>
          
          <Accordion type="single" collapsible className="border-none">
            <AccordionItem value="tours" className="border-none">
              <AccordionTrigger className="py-3 px-3 rounded-lg hover:bg-gray-100 text-gray-900 font-medium">
                Tours 
                <div className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full ml-2">
                  Lo más deseado
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-1 pb-2 px-6 space-y-1">
                <Link to="/tours/zurich" className="block py-2 text-gray-700 hover:text-red-600">
                  Tour por Zúrich
                </Link>
                <Link to="/tours/alpes-suizos" className="block py-2 text-gray-700 hover:text-red-600">
                  Alpes Suizos
                </Link>
                <Link to="/tours/appenzell" className="block py-2 text-gray-700 hover:text-red-600">
                  Appenzell
                </Link>
                <Link to="/tours/pack" className="block py-2 text-gray-700 hover:text-red-600">
                  Pack Promocional
                </Link>
                <Link to="/tours/privados" className="block py-2 text-gray-700 hover:text-red-600">
                  Tours Privados
                </Link>
                <Link to="/tours/grupos" className="block py-2 text-gray-700 hover:text-red-600">
                  Tours en Grupo
                </Link>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="servicios" className="border-none">
              <AccordionTrigger className="py-3 px-3 rounded-lg hover:bg-gray-100 text-gray-900 font-medium">
                Servicios
              </AccordionTrigger>
              <AccordionContent className="pt-1 pb-2 px-6 space-y-1">
                <Link to="/servicios/traslados" className="block py-2 text-gray-700 hover:text-red-600">
                  Traslados
                </Link>
                <Link to="/servicios/guias" className="block py-2 text-gray-700 hover:text-red-600">
                  Guías Turísticos
                </Link>
                <Link to="/servicios/fotografias" className="block py-2 text-gray-700 hover:text-red-600">
                  Sesiones Fotográficas
                </Link>
                <Link to="/servicios/consultoria" className="block py-2 text-gray-700 hover:text-red-600">
                  Consultoría de Viaje
                </Link>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="experiencias" className="border-none">
              <AccordionTrigger className="py-3 px-3 rounded-lg hover:bg-gray-100 text-gray-900 font-medium">
                Experiencias
              </AccordionTrigger>
              <AccordionContent className="pt-1 pb-2 px-6 space-y-1">
                <Link to="/experiencias/lagos" className="block py-2 text-gray-700 hover:text-red-600">
                  Lagos Cristalinos
                </Link>
                <Link to="/experiencias/trenes" className="block py-2 text-gray-700 hover:text-red-600">
                  Trenes Panorámicos
                </Link>
                <Link to="/experiencias/paisajes" className="block py-2 text-gray-700 hover:text-red-600">
                  Paisajes Alpinos
                </Link>
                <Link to="/experiencias/gastronomia" className="block py-2 text-gray-700 hover:text-red-600">
                  Gastronomía Local
                </Link>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          
          <Link 
            to="/sobre-nosotros" 
            className="block py-3 px-3 rounded-lg hover:bg-gray-100 text-gray-900 font-medium"
          >
            Sobre Nosotros
          </Link>
          
          <Link 
            to="/contacto" 
            className="block py-3 px-3 rounded-lg hover:bg-gray-100 text-gray-900 font-medium"
          >
            Contacto
          </Link>
          
          <Link 
            to="/flota" 
            className="block py-3 px-3 rounded-lg hover:bg-gray-100 text-gray-900 font-medium"
          >
            Flota
          </Link>
          
          <Link 
            to="/blog" 
            className="block py-3 px-3 rounded-lg hover:bg-gray-100 text-gray-900 font-medium"
          >
            Blog
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default MobileNav;
