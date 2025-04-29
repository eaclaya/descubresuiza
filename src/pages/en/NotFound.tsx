
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "@/context/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error(
      "404 Error: User tried to access a non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Page not found | Error 404 | Discover Switzerland</title>
        <meta name="description" content="Sorry, the page you're looking for doesn't exist or has been moved. Explore our private tours in Switzerland with expert local guides." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://descubresuiza.com/en" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <img 
              src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
              alt="Discover Switzerland Logo" 
              title="Discover Switzerland - Private tours in Switzerland"
              className="w-32 h-auto mx-auto mb-8" 
            />
            
            <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">404</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
              {t.notFound.title}
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              {t.notFound.message}
              <br />
              Please use one of the links below to continue browsing.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => window.history.back()} 
                variant="outline" 
                className="flex items-center gap-2"
                title="Go back to the previous page"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.notFound.actions.backButton}
              </Button>
              
              <Link to="/en" title="Go to the homepage">
                <Button className="bg-red-600 hover:bg-red-700 flex items-center gap-2">
                  <Home className="h-4 w-4" aria-hidden="true" />
                  {t.notFound.actions.homeButton}
                </Button>
              </Link>
            </div>
            
            <div className="mt-12">
              <h3 className="text-xl font-medium text-gray-700 mb-4">
                {t.notFound.lookingFor}
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/en/tours/zurich" title="Zurich Tour">
                  <Button variant="outline" size="sm">{t.notFound.tours.zurich}</Button>
                </Link>
                <Link to="/en/tours/swiss-alps" title="Swiss Alps Tour">
                  <Button variant="outline" size="sm">{t.notFound.tours.alpes}</Button>
                </Link>
                <Link to="/en/tours/appenzell" title="Appenzell Tour">
                  <Button variant="outline" size="sm">{t.notFound.tours.appenzell}</Button>
                </Link>
                <Link to="/en/tours" title="See all tours">
                  <Button variant="outline" size="sm">{t.notFound.tours.all}</Button>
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
