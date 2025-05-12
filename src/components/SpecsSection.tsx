
import React from "react";
import { Calendar, ShieldCheck, CreditCard, Clock, Languages, Smile, CheckCircle, Car } from "lucide-react";
import { useTranslation } from "react-i18next";

const SpecsSection = () => {
  const { t } = useTranslation();
  
  return <section className="py-20 bg-red-600 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('specs.title')}
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            {t('specs.description')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Fechas disponibles */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/20 rounded-full p-4 mb-4">
              <Calendar className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('specs.dates.title')}</h3>
            <p className="opacity-90">
              {t('specs.dates.description')}
            </p>
          </div>
          
          {/* Máxima seguridad */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/20 rounded-full p-4 mb-4">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('specs.safety.title')}</h3>
            <p className="opacity-90">
              {t('specs.safety.description')}
            </p>
          </div>
          
          {/* Pago flexible */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/20 rounded-full p-4 mb-4">
              <CreditCard className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('specs.payment.title')}</h3>
            <p className="opacity-90">
              {t('specs.payment.description')}
            </p>
          </div>
          
          {/* Duración adaptada */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/20 rounded-full p-4 mb-4">
              <Clock className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('specs.duration.title')}</h3>
            <p className="opacity-90">
              {t('specs.duration.description')}
            </p>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto mt-16 pt-12 border-t border-white/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <div className="bg-white/20 rounded-full p-2 mr-4">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-lg">{t('specs.features.multilingual.title')}</h4>
                <p className="opacity-90 text-sm">{t('specs.features.multilingual.description')}</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white/20 rounded-full p-2 mr-4">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-lg">{t('specs.features.customized.title')}</h4>
                <p className="opacity-90 text-sm">{t('specs.features.customized.description')}</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white/20 rounded-full p-2 mr-4">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-lg">{t('specs.features.transport.title')}</h4>
                <p className="opacity-90 text-sm">{t('specs.features.transport.description')}</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-white/20 rounded-full p-2 mr-4">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-lg">{t('specs.features.authentic.title')}</h4>
                <p className="opacity-90 text-sm">{t('specs.features.authentic.description')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default SpecsSection;
