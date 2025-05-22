
import React from "react";
import { useTranslation } from "react-i18next";

const ExperienceVideoSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="relative py-12 md:py-20 bg-white border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-2">
            {t("experienceVideo.title", "Vive la Experiencia Descubre Suiza")}
          </h2>
          <p className="text-lg text-gray-700">
            {t("experienceVideo.description", "Descubre en pocos minutos por qué cientos de viajeros eligen nuestros tours. ¡Dale play a nuestro video y enamórate de Suiza!")}
          </p>
        </div>
        <div className="w-full max-w-3xl mx-auto aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-200">
          <iframe
            title={t("experienceVideo.iframeTitle", "Descubre Suiza Video")}
            src="https://www.youtube.com/embed/aZh_U6_Vf8g"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ExperienceVideoSection;
