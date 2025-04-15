
import React from "react";
import { useLanguage } from "@/context/LanguageContext";

const ServicesHeader: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <div className="text-center mb-12 pt-10">
      <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
        {t('services.since')} 2008
      </div>
      <h1 className="text-4xl font-bold text-red-600 mb-4">{t('services.title')}</h1>
      <p className="text-lg text-gray-600 max-w-3xl mx-auto">
        {t('services.intro')}
      </p>
      <div className="mt-8 max-w-4xl mx-auto">
        <p className="text-md text-gray-500">
          {t('services.description.part1')}
        </p>
        <p className="text-md text-gray-500 mt-4">
          {t('services.description.part2')}
        </p>
      </div>
    </div>
  );
};

export default ServicesHeader;
