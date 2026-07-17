import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const HeroSectionV2: React.FC = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  // Localized texts for the hero section
  const isEn = currentLang === "en";

  const partnerLabel = isEn ? "OFFICIAL SBB PARTNER" : "SOCIO OFICIAL DE SBB";
  
  const headingText = isEn ? (
    <>
      Plan your <br />
      <span className="text-red-600 italic font-serif font-normal">Alpine Holiday</span> <br />
      in 10 seconds.
    </>
  ) : (
    <>
      Planifica tus <br />
      <span className="text-red-600 italic font-serif font-normal">Vacaciones Alpinas</span> <br />
      en 10 segundos.
    </>
  );

  const descriptionText = isEn
    ? "Curated rail passes, premium panoramic mountain cabins, and unsullied boutique stays across the Swiss Alps."
    : "Pases de tren seleccionados, cabañas de montaña panorámicas premium y estancias boutique impecables en los Alpes suizos.";

  const ctaText = isEn ? "EXPLORE PACKAGES" : "EXPLORAR PAQUETES";
  
  const ratingLabel = isEn ? "Trustpilot Rating" : "Valoración en Trustpilot";
  const tripsLabel = isEn ? "Trips Arranged" : "Viajes Organizados";
  const imageBadge = isEn ? "BERNINA EXPRESS ROUTE" : "RUTA BERNINA EXPRESS";

  return (
    <section className="w-full bg-[#fafafa] pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-[11px] font-bold tracking-widest text-red-600 uppercase block">
            {partnerLabel}
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-neutral-900 leading-[1.1] md:leading-[1.15]">
            {headingText}
          </h1>
          
          <p className="text-neutral-500 text-sm md:text-base font-light leading-relaxed max-w-md">
            {descriptionText}
          </p>
          
          <div className="pt-2">
            <Link 
              to="/tours" 
              className="inline-flex items-center bg-neutral-950 text-white font-semibold text-xs tracking-widest uppercase py-4 px-8 rounded-full hover:bg-red-600 transition-colors shadow-md group"
            >
              {ctaText} <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex items-center space-x-12 pt-6 border-t border-neutral-200/60 max-w-sm">
            <div>
              <span className="text-xl font-bold text-neutral-900">4.8 / 5</span>
              <span className="text-[11px] text-neutral-400 font-light block mt-0.5">
                {ratingLabel}
              </span>
            </div>
            <div>
              <span className="text-xl font-bold text-neutral-900">142k+</span>
              <span className="text-[11px] text-neutral-400 font-light block mt-0.5">
                {tripsLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[32px] shadow-sm bg-neutral-100 aspect-[4/3] md:aspect-[16/11]">
            <img 
              src="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=80" 
              alt="Swiss Alps Lauterbrunnen Landscape" 
              className="w-full h-full object-cover"
            />
            {/* Route Badge inside the image */}
            <span className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-md">
              {imageBadge}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionV2;
