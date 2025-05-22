
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { PlayCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ExperienceVideoSection: React.FC = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <section
      className="relative py-16 bg-gradient-to-b from-[#fff] via-[#fafbfb] to-[#eef2f6] border-t border-gray-200 overflow-hidden"
    >
      {/* Fondo geométrico suizo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <svg
          width="100%"
          height="100%"
          className="opacity-10"
          style={{ position: "absolute" }}
        >
          <defs>
            <pattern
              id="swissCrossPattern"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <rect x="20" y="0" width="8" height="48" fill="#e30613" />
              <rect x="0" y="20" width="48" height="8" fill="#e30613" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#swissCrossPattern)" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#c10016] mb-2 tracking-tight drop-shadow">
            {t("experienceVideo.title", "Vive la Experiencia Descubre Suiza")}
          </h2>
          <p className="text-lg md:text-xl text-gray-700 font-medium">
            {t("experienceVideo.description", "Descubre en pocos minutos por qué cientos de viajeros eligen nuestros tours. ¡Dale play a nuestro video y enamórate de Suiza!")}
          </p>
        </div>
        <div className="w-full flex justify-center">
          <div className="relative max-w-2xl w-full rounded-2xl shadow-2xl bg-white border border-[#e30613]/20 overflow-hidden aspect-video group transition hover:shadow-red-200">
            {/* Thumbnail img para mejorar el aspecto visual */}
            <img
              src="https://img.youtube.com/vi/aZh_U6_Vf8g/maxresdefault.jpg"
              alt="Descubre Suiza Video"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${open ? "opacity-0" : "opacity-100"}`}
              draggable={false}
            />
            {/* Overlay oscuro para el efecto premium*/}
            <div className={`absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors pointer-events-none ${open ? "opacity-0" : "opacity-100"}`}></div>
            {/* Botón Play grande */}
            {!open && (
              <button
                aria-label="Ver video de experiencia"
                className="absolute inset-0 flex items-center justify-center z-10 group"
                onClick={() => setOpen(true)}
              >
                <span className="inline-flex items-center justify-center w-20 h-20 md:w-28 md:h-28 rounded-full bg-white/90 hover:bg-red-600 hover:text-white shadow-lg border-4 border-[#e30613] text-[#e30613] hover:scale-105 transition-all text-7xl">
                  <PlayCircle className="w-16 h-16" />
                </span>
              </button>
            )}
            {/* Iframe oculto hasta que se haga click */}
            <AnimatePresence>
              {open && (
                <motion.div
                  className="absolute inset-0 w-full h-full bg-black/95 flex items-center justify-center z-40"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32 }}
                >
                  <button
                    className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/80 hover:bg-[#e30613] hover:text-white text-[#e30613] shadow-md transition"
                    aria-label="Cerrar video"
                    onClick={() => setOpen(false)}
                  >
                    <X className="w-7 h-7" />
                  </button>
                  <iframe
                    title={t("experienceVideo.iframeTitle", "Descubre Suiza Video")}
                    src="https://www.youtube.com/embed/aZh_U6_Vf8g?autoplay=1"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full rounded-xl"
                  ></iframe>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceVideoSection;
