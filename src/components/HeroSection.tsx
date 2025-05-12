
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

const HeroSection = () => {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  
  // Prepare urls with language prefix
  const toursPath = currentLanguage.code === 'es' ? '/tours' : `/${currentLanguage.code}/tours`;
  
  return (
    <section className="relative h-screen overflow-hidden bg-zinc-50">
      <div className="absolute inset-0 -z-10">
        <div className="h-full w-full bg-[url('/lovable-uploads/2eb2692f-ad71-4f0f-99a0-01bc746517c8.jpg')] bg-cover bg-center bg-no-repeat opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-red-800/20" />
      </div>

      <div className="container relative z-10 mx-auto flex h-full items-center px-4">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800"
          >
            {t('hero.badge')}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl"
          >
            {t('hero.title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-600"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <Button asChild size="lg" className="bg-red-600 text-white hover:bg-red-700">
              <Link to={toursPath}>{t('hero.cta.book')}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-white">
              <a href="#features">{t('hero.cta.discover')}</a>
            </Button>
          </motion.div>

          {/* Cards row */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-xl bg-white/80 p-6 shadow-md backdrop-blur-sm transition-all hover:shadow-lg">
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-red-50"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-slate-900">{t('hero.viewpoints')}</h3>
                <p className="mt-2 text-sm text-slate-600">{t('hero.viewpointsSubtitle')}</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-xl bg-white/80 p-6 shadow-md backdrop-blur-sm transition-all hover:shadow-lg">
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-red-50"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-slate-900">{t('hero.zurich')}</h3>
                <p className="mt-2 text-sm text-slate-600">{t('hero.zurichSubtitle')}</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-xl bg-white/80 p-6 shadow-md backdrop-blur-sm transition-all hover:shadow-lg">
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-red-50"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-slate-900">{t('hero.valleys')}</h3>
                <p className="mt-2 text-sm text-slate-600">{t('hero.valleysSubtitle')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
