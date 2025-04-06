
import React from "react";
import SwissProgressBar from "@/components/SwissProgressBar";
import { Helmet } from "react-helmet-async";

const ServicesHeader: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Tours y Servicios en Suiza | Experiencias Exclusivas | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Descubre nuestros tours y servicios exclusivos en Suiza: Zúrich, Alpes Suizos, Appenzell, sesiones fotográficas profesionales y traslados. Tours privados y grupales con guías expertos." 
        />
        <meta 
          name="keywords" 
          content="tour Zúrich, cascadas del Rin, chocolate Lindt, Alpes Suizos, Appenzell, tours privados Suiza, sesiones fotográficas Suiza, traslados Suiza" 
        />
        <meta property="og:title" content="Tours y Servicios en Suiza | Experiencias Exclusivas | Descubre Suiza" />
        <meta property="og:description" content="Explora Suiza con nuestros tours exclusivos. Visita Zúrich, las Cascadas del Rin, la fábrica Lindt, los Alpes y más. Tours privados y grupales disponibles." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/servicios" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1527668752968-14dc70a27c95" />
        <link rel="canonical" href="https://descubresuiza.com/servicios" />
      </Helmet>
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <div className="text-center mb-16">
        <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
          Desde 2008
        </div>
        <h1 className="text-4xl font-bold text-red-600 mb-4">Descubre Suiza con Nuestros Servicios</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          En Descubre Suiza nos enorgullece ofrecer una amplia variedad de experiencias diseñadas para que tu visita a Suiza sea inolvidable. 
          Con más de 15 años de experiencia, nos enfocamos en crear recuerdos únicos a través de tours personalizados y servicios de calidad.
        </p>
      </div>
    </>
  );
};

export default ServicesHeader;
