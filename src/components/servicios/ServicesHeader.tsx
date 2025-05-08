
import React from "react";
import { useTranslation } from "react-i18next";

const ServicesHeader: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="text-center mb-12 pt-10">
      <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
        {t('services.header.badge')}
      </div>
      <h1 className="text-4xl font-bold text-red-600 mb-4">{t('services.header.title')}</h1>
      <p className="text-lg text-gray-600 max-w-3xl mx-auto">
        {t('services.header.description')}
      </p>
      <div className="mt-8 max-w-4xl mx-auto">
        <p className="text-md text-gray-500">
          {t('services.header.additionalInfo')}
        </p>
      </div>
    </div>
  );
};

export default ServicesHeader;
