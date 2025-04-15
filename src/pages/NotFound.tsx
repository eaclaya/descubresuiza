
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/context/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t, getLocalizedPath } = useLanguage();

  useEffect(() => {
    console.error(
      "404 Error: Usuario intentó acceder a una ruta inexistente:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('seo.notFound.title')}</title>
        <meta name="description" content={t('seo.notFound.description')} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://descubresuiza.com" />
        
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
              {t('errors.pageNotFound')}
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              {t('seo.notFound.description')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => window.history.back()} 
                variant="outline" 
                className="flex items-center gap-2"
                title={t('buttons.goBack')}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t('buttons.goBack')}
              </Button>
              
              <Link to={getLocalizedPath("/")} title={t('buttons.goHome')}>
                <Button className="bg-red-600 hover:bg-red-700 flex items-center gap-2">
                  <Home className="h-4 w-4" aria-hidden="true" />
                  {t('buttons.goHome')}
                </Button>
              </Link>
            </div>
            
            <div className="mt-12">
              <h3 className="text-xl font-medium text-gray-700 mb-4">{t('tours.title') || '¿Buscabas alguno de nuestros tours?'}</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to={getLocalizedPath("/tours/zurich")} title={t('tours.zurich')}>
                  <Button variant="outline" size="sm">{t('tours.zurich')}</Button>
                </Link>
                <Link to={getLocalizedPath("/tours/alpes")} title={t('tours.alps')}>
                  <Button variant="outline" size="sm">{t('tours.alps')}</Button>
                </Link>
                <Link to={getLocalizedPath("/tours/appenzell")} title={t('tours.appenzell')}>
                  <Button variant="outline" size="sm">{t('tours.appenzell')}</Button>
                </Link>
                <Link to={getLocalizedPath("/tours")} title={t('misc.viewAll')}>
                  <Button variant="outline" size="sm">{t('misc.viewAll')}</Button>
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
