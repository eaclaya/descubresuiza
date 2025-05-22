
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Mini helper para fondo glassmorphism
const GlassCard: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    className="relative w-full max-w-3xl mx-auto rounded-3xl bg-white/70 backdrop-blur-lg border border-[#e30613]/30 shadow-xl shadow-[#e30613]/5 hover:shadow-2xl transition-all duration-300 overflow-hidden"
  >
    {children}
  </div>
);

const ExperienceVideoSection: React.FC = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <section className="relative py-20 md:py-[90px] bg-gradient-to-b from-white via-[#fafbfd] to-[#f5f6fa] border-t border-gray-200/40 overflow-visible">
      {/* Fondo geométrico suizo: visible solo en desktop */}
      <div aria-hidden="true" className="hidden md:block absolute inset-0 pointer-events-none z-0">
        <svg
          width="100%"
          height="100%"
          className="opacity-10"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <pattern
              id="swissCrossPatternNew"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <rect x="20" y="0" width="8" height="48" fill="#e30613" />
              <rect x="0" y="20" width="48" height="8" fill="#e30613" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#swissCrossPatternNew)" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-3 flex flex-col items-center">
        {/* Titular y descripción */}
        <div className="w-full max-w-2xl text-center mb-12 px-2">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#c10016] mb-3 tracking-tight drop-shadow-sm">
            {t("experienceVideo.title", "Vive la Experiencia Descubre Suiza")}
          </h2>
          <p className="text-lg md:text-xl text-gray-700 font-medium max-w-xl mx-auto">
            {t("experienceVideo.description", "Descubre en pocos minutos por qué cientos de viajeros eligen nuestros tours. ¡Dale play a nuestro video y enamórate de Suiza!")}
          </p>
        </div>
        {/* Card del video */}
        <GlassCard>
          <div className="aspect-video relative group cursor-pointer transition-all">
            {/* Imagen de fondo (thumbnail) */}
            <img
              src="https://img.youtube.com/vi/aZh_U6_Vf8g/maxresdefault.jpg"
              alt="Descubre Suiza Video"
              className={`absolute inset-0 w-full h-full object-cover rounded-3xl transition-opacity duration-400 ${open ? "opacity-0" : "opacity-100"}`}
              draggable={false}
            />
            {/* Capa extra opaca para efecto "premium" */}
            <div className={`absolute inset-0 bg-gradient-to-tr from-[#e30613]/20 via-white/30 to-[#f5f5f5]/70 group-hover:from-[#e30613]/30 transition-all rounded-3xl z-10 ${open ? "opacity-0" : "opacity-100"}`}></div>
            {/* Botón Play visible si no está abierto */}
            {!open && (
              <button
                aria-label="Ver video Descubre Suiza"
                className="absolute inset-0 flex items-center justify-center z-20"
                onClick={() => setOpen(true)}
              >
                <motion.span
                  className="inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#e30613] text-white shadow-lg border-4 border-white/80 hover:scale-110 hover:bg-[#c10016] transition-all duration-200"
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.07 }}
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                >
                  <Play className="w-16 h-16 md:w-20 md:h-20" strokeWidth={1.75} />
                </motion.span>
              </button>
            )}
            {/* Shadow mejora al hover */}
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#e30613]/20 to-transparent z-10 rounded-b-3xl pointer-events-none" />
            {/* Overlay video modal */}
            <AnimatePresence>
              {open && (
                <motion.div
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[999]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.38 }}
                >
                  {/* Fondo clickable para cerrar */}
                  <button
                    className="absolute inset-0 w-full h-full cursor-pointer bg-transparent"
                    aria-label="Cerrar reproductor de video"
                    onClick={() => setOpen(false)}
                    tabIndex={-1}
                  />
                  {/* CARD VIDEO */}
                  <motion.div
                    className="relative max-w-3xl w-[92vw] rounded-2xl overflow-hidden shadow-2xl border border-white/40"
                    initial={{ scale: 0.97, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.96, opacity: 0 }}
                    transition={{ duration: 0.34, type: "spring" }}
                  >
                    {/* Botón cerrar */}
                    <button
                      className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-[#e30613] hover:text-white text-[#e30613] shadow transition"
                      aria-label="Cerrar video"
                      onClick={() => setOpen(false)}
                    >
                      <svg width={28} height={28} viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <iframe
                      title={t("experienceVideo.iframeTitle", "Descubre Suiza Video")}
                      src="https://www.youtube.com/embed/aZh_U6_Vf8g?autoplay=1&rel=0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full aspect-video block rounded-2xl bg-black"
                    ></iframe>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

export default ExperienceVideoSection;
