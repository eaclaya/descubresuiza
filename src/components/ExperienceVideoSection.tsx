
import React from "react";

const ExperienceVideoSection = () => (
  <section className="bg-white py-10 lg:py-16">
    <div className="container mx-auto px-4 flex flex-col items-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-3 text-center text-red-700 gradient-text">
        Mira Nuestras Experiencias en Vídeo
      </h2>
      <p className="text-base md:text-lg text-gray-700 mb-6 text-center max-w-2xl">
        Descubre la magia de Suiza en movimiento y conoce de cerca las aventuras y paisajes que te esperan con nuestro equipo.
      </p>
      <div className="w-full max-w-3xl aspect-video rounded-lg overflow-hidden shadow-lg border border-gray-200">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/aZh_U6_Vf8g"
          title="Experiencias Descubre Suiza"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    </div>
  </section>
);

export default ExperienceVideoSection;
