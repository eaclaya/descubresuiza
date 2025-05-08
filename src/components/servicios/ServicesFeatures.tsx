
import React from "react";
import { Clock, Globe, HeartHandshake, CreditCard } from "lucide-react";
import { useTranslation } from "react-i18next";

const ServicesFeatures: React.FC = () => {
  const { t } = useTranslation();
  
  return <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl font-bold mb-6">{t('services.features.title')}</h2>
        <p className="text-gray-600 mb-8">
          {t('services.features.description')}
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-start">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">{t('services.features.experience')}</h3>
              <p className="text-sm text-gray-600">
                {t('services.features.experienceDescription')}
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">{t('services.features.localKnowledge')}</h3>
              <p className="text-sm text-gray-600">
                {t('services.features.localKnowledgeDescription')}
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">{t('services.features.personalizedAttention')}</h3>
              <p className="text-sm text-gray-600">
                {t('services.features.personalizedAttentionDescription')}
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3 text-red-600">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">{t('services.features.securePayment')}</h3>
              <p className="text-sm text-gray-600">
                {t('services.features.securePaymentDescription')}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative">
        <div className="rounded-2xl overflow-hidden shadow-md">
          <img src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Swiss landscape with mountains" className="w-full h-full object-cover" />
        </div>
        <div className="absolute -bottom-6 -left-6 w-1/2 rounded-lg overflow-hidden shadow-md">
          
        </div>
      </div>
    </div>;
};

export default ServicesFeatures;
