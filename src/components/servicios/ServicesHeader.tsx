
import React from "react";
import SwissProgressBar from "@/components/SwissProgressBar";

const ServicesHeader: React.FC = () => {
  return (
    <>
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <div className="text-center mb-16">
        <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
          Desde 2008
        </div>
        <h1 className="text-4xl font-bold text-red-600 mb-4">Servicios Exclusivos en Suiza</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          En Descubre Suiza nos enorgullece ofrecer una amplia variedad de experiencias diseñadas para que tu visita a Suiza sea inolvidable. 
          Con más de 15 años de experiencia, nos enfocamos en crear recuerdos únicos a través de tours personalizados y servicios de calidad.
        </p>
        <div className="mt-8 max-w-4xl mx-auto">
          <p className="text-md text-gray-500">
            Nuestros guías locales bilingües te acompañarán en cada paso del camino, compartiendo conocimientos privilegiados sobre la cultura, historia y secretos de cada rincón que visites. Nos distinguimos por ofrecer una experiencia completamente personalizada y adaptada a tus intereses y necesidades.
          </p>
          <p className="text-md text-gray-500 mt-4">
            Ya sea que desees explorar los impresionantes Alpes Suizos, descubrir el encanto de Zúrich, sumergirte en la auténtica tradición de Appenzell o simplemente disfrutar de los paisajes más espectaculares, tenemos el servicio perfecto para ti. Todos nuestros tours incluyen transporte privado, guía personal, y múltiples paradas fotográficas para capturar recuerdos inolvidables.
          </p>
        </div>
      </div>
    </>
  );
};

export default ServicesHeader;
