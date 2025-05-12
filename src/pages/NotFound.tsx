
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  
  // Determine if we're in an English route
  const isEnglishPath = location.pathname.startsWith('/en');
  const langPrefix = isEnglishPath ? '/en' : '';
  
  useEffect(() => {
    console.error(
      "404 Error: Usuario intentó acceder a una ruta inexistente:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('notFound.title', 'Página no encontrada | Error 404 | Descubre Suiza')}</title>
        <meta name="description" content={t('notFound.metaDescription', 'Lo sentimos, la página que buscas no existe o ha sido movida. Explora nuestros tours privados en Suiza con guías locales expertos.')} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`https://descubresuiza.com${langPrefix}`} />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <img 
              src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
              alt="Logo Descubre Suiza" 
              title="Descubre Suiza - Tours privados en Suiza"
              className="w-32 h-auto mx-auto mb-8" 
            />
            
            <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">404</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
              {t('notFound.pageNotFound', 'Página no encontrada')}
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              {t('notFound.sorry', 'Lo sentimos, la página que estás buscando no existe o ha sido movida.')}
              <br />
              {t('notFound.useLinks', 'Por favor, utiliza uno de los enlaces a continuación para continuar navegando.')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => window.history.back()} 
                variant="outline" 
                className="flex items-center gap-2"
                title={t('notFound.goBack', 'Volver a la página anterior')}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t('notFound.back', 'Volver atrás')}
              </Button>
              
              <Link to={langPrefix || "/"} title={t('notFound.goHome', 'Ir a la página de inicio')}>
                <Button className="bg-red-600 hover:bg-red-700 flex items-center gap-2">
                  <Home className="h-4 w-4" aria-hidden="true" />
                  {t('notFound.home', 'Ir a inicio')}
                </Button>
              </Link>
            </div>
            
            <div className="mt-12">
              <h3 className="text-xl font-medium text-gray-700 mb-4">{t('notFound.lookingFor', '¿Buscabas alguno de nuestros tours?')}</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to={`${langPrefix}/tours/zurich`} title={t('tours.zurich', 'Tour de Zúrich')}>
                  <Button variant="outline" size="sm">{t('tours.zurich', 'Tour de Zúrich')}</Button>
                </Link>
                <Link to={`${langPrefix}/tours/alpes`} title={t('tours.alps', 'Tour de los Alpes Suizos')}>
                  <Button variant="outline" size="sm">{t('tours.alps', 'Tour Alpes Suizos')}</Button>
                </Link>
                <Link to={`${langPrefix}/tours/appenzell`} title={t('tours.appenzell', 'Tour de Appenzell')}>
                  <Button variant="outline" size="sm">{t('tours.appenzell', 'Tour de Appenzell')}</Button>
                </Link>
                <Link to={`${langPrefix}/tours`} title={t('tours.viewAll', 'Ver todos los tours')}>
                  <Button variant="outline" size="sm">{t('tours.viewAll', 'Ver todos los tours')}</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
