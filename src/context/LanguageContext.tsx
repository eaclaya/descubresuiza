
import React, { createContext, useContext, ReactNode } from 'react';
import { SupportedLanguages, common, home, tours, contact, faq, team, fleet, myBookings, notFound } from '@/utils/i18n/translations';
import useLanguage from '@/hooks/useLanguage';

type TranslationsType = {
  common: typeof common.es;
  home: typeof home.es;
  tours: typeof tours.es;
  contact: typeof contact.es;
  faq: typeof faq.es;
  team: typeof team.es;
  fleet: typeof fleet.es;
  myBookings: typeof myBookings.es;
  notFound: typeof notFound.es;
};

interface LanguageContextType {
  currentLanguage: SupportedLanguages;
  changeLanguage: (lang: SupportedLanguages) => void;
  getPathInLanguage: (lang: SupportedLanguages) => string;
  t: TranslationsType;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentLanguage, changeLanguage, getPathInLanguage } = useLanguage();

  // Get translations based on current language
  const getTranslations = (): TranslationsType => {
    return {
      // For languages that are not fully translated (de and fr),
      // fallback to English or Spanish translations
      common: common[currentLanguage] || common.es,
      home: home[currentLanguage] || home.es,
      tours: tours[currentLanguage] || tours.es,
      contact: contact[currentLanguage] || contact.es,
      faq: faq[currentLanguage] || faq.es,
      team: team[currentLanguage] || team.es,
      fleet: fleet[currentLanguage] || fleet.es,
      myBookings: myBookings[currentLanguage] || myBookings.es,
      notFound: notFound[currentLanguage] || notFound.es,
    };
  };

  const t = getTranslations();

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage, getPathInLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
