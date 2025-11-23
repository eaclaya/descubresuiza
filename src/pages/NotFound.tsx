
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import PageLayout from "@/components/PageLayout";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error(
      "404 Error: Usuario intentó acceder a una ruta inexistente:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <PageLayout>
      <Helmet>
        <title>Page Not Found | Error 404 | Discover Switzerland</title>
        <meta name="description" content="Sorry, the page you're looking for doesn't exist or has been moved. Explore our private tours in Switzerland with expert local guides." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://descubresuiza.com" />
        
        {/* Viewport para dispositivos móviles */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow bg-white">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-2xl mx-auto text-center">
              <img 
                src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
                alt="Logo Descubre Suiza" 
                title="Descubre Suiza - Tours privados en Suiza"
                className="w-32 h-auto mx-auto mb-8" 
              />
              
              <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">404</h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
                {t('tours.notFound')}
              </h2>
              
              <p className="text-lg text-gray-600 mb-8">
                {t('tours.tourNotExistsOrRemoved')}
                <br />
                {t('contact.form.redirectingToHome')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => window.history.back()} 
                  variant="outline" 
                  className="flex items-center gap-2"
                  title="Go back to previous page"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {t('toursCTA.back')}
                </Button>
                
                <Link to="/" title="Go to home page">
                  <Button className="bg-red-600 hover:bg-red-700 flex items-center gap-2">
                    <Home className="h-4 w-4" aria-hidden="true" />
                    {t('navigation.home')}
                  </Button>
                </Link>
              </div>
              
              <div className="mt-12">
                <h3 className="text-xl font-medium text-gray-700 mb-4">
                  {t('tours.viewAllTours')}
                </h3>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Link to="/tours/zurich" title="Tour of Zurich">
                    <Button variant="outline" size="sm">{t('tours.zurich')}</Button>
                  </Link>
                  <Link to="/tours/alpes" title="Swiss Alps Tour">
                    <Button variant="outline" size="sm">{t('tours.alps')}</Button>
                  </Link>
                  <Link to="/tours/appenzell" title="Appenzell Tour">
                    <Button variant="outline" size="sm">{t('tours.appenzell')}</Button>
                  </Link>
                  <Link to="/tours" title="View all tours">
                    <Button variant="outline" size="sm">{t('tours.viewAllTours')}</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </PageLayout>
  );
};

export default NotFound;
