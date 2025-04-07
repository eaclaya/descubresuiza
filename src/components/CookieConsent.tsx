
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState<boolean>(false);

  useEffect(() => {
    // Check if user has previously accepted cookies
    const hasAccepted = localStorage.getItem("cookieConsent") === "accepted";
    
    if (!hasAccepted) {
      // Show cookie banner after a slight delay
      const timer = setTimeout(() => setShowConsent(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowConsent(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setShowConsent(false);
    // Here you would disable any non-essential cookies
  };

  const handleClose = () => {
    setShowConsent(false);
  };

  if (!showConsent) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-50 p-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1 pr-4">
            <h3 className="font-medium text-lg mb-2">Utilizamos cookies</h3>
            <p className="text-gray-600 text-sm">
              Utilizamos cookies propias y de terceros para mejorar tu experiencia y nuestros servicios, analizando la navegación en nuestro sitio web.
              <Link to="/politica-privacidad" className="text-red-600 hover:underline ml-1">
                Conoce más sobre nuestra política de privacidad
              </Link>.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={handleReject}>
              Rechazar
            </Button>
            <Button className="bg-red-600 hover:bg-red-700" size="sm" onClick={handleAccept}>
              Aceptar
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden" onClick={handleClose}>
              <X className="h-4 w-4" />
              <span className="sr-only">Cerrar</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
