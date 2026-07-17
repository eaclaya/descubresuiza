import React from 'react';
import { useTranslation } from 'react-i18next';

const WhatsAppFloat: React.FC = () => {
  const { t } = useTranslation();
  return (
    <a 
      href="https://wa.me/41782469559" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="whatsapp-float fixed bottom-6 right-6 z-50 bg-neutral-950 text-white hover:bg-red-600 p-4 rounded-full flex items-center justify-center shadow-2xl border border-neutral-800 hover:border-red-500 transition-all duration-300 group"
      aria-label="Chat via WhatsApp"
    >
      <svg className="w-6 h-6 transition-transform group-hover:rotate-12" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.847.001-2.633-1.019-5.101-2.872-6.958C16.612 1.943 14.153 1.22 11.53 1.22c-5.44 0-9.866 4.415-9.869 9.851-.001 1.764.477 3.39 1.383 4.861L1.93 21.92l6.104-1.603zM16.92 14.88c-.29-.145-1.72-.848-1.987-.946-.266-.097-.46-.145-.653.145-.193.291-.747.946-.917 1.14-.17.193-.34.218-.63.073-.29-.145-1.229-.453-2.34-1.445-.865-.772-1.45-1.725-1.62-2.016-.17-.29-.018-.447.127-.592.13-.13.29-.34.436-.509.145-.17.193-.291.29-.485.097-.194.049-.364-.025-.509-.073-.146-.653-1.577-.895-2.158-.236-.569-.475-.492-.653-.501-.17-.008-.364-.01-.557-.01-.194 0-.509.073-.776.364-.266.291-1.018.995-1.018 2.427 0 1.432 1.042 2.815 1.188 3.008.145.194 2.05 3.13 4.965 4.387.694.3 1.236.479 1.659.613.698.222 1.334.191 1.838.116.56-.083 1.72-.703 1.962-1.383.243-.679.243-1.261.17-1.383-.073-.122-.267-.218-.557-.364z"/>
      </svg>
      <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] group-hover:ml-2 text-[11px] font-bold tracking-widest uppercase transition-all duration-300 whitespace-nowrap">
        {t('chatNow', 'Chat Now')}
      </span>
    </a>
  );
};

export default WhatsAppFloat;
