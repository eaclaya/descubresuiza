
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
        <h1 className="text-4xl font-bold text-red-600 mb-4">Nuestros Servicios</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          En Descubre Suiza nos enorgullece ofrecer una amplia variedad de experiencias diseñadas para que tu visita a Suiza sea inolvidable. Con más de 15 años de experiencia, nos enfocamos en crear recuerdos únicos a través de tours personalizados y servicios de calidad.
        </p>
      </div>
    </>
  );
};

export default ServicesHeader;
