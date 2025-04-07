
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Cookie } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    // Verificar si el usuario ya ha elegido preferencias de cookies
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    setPreferences({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true
    });
    localStorage.setItem("cookieConsent", JSON.stringify({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString()
    }));
    setShowBanner(false);
    setShowPreferences(false);
  };

  const rejectNonEssential = () => {
    setPreferences({
      ...preferences,
      functional: false,
      analytics: false,
      marketing: false
    });
    localStorage.setItem("cookieConsent", JSON.stringify({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString()
    }));
    setShowBanner(false);
    setShowPreferences(false);
  };

  const savePreferences = () => {
    localStorage.setItem("cookieConsent", JSON.stringify({
      ...preferences,
      timestamp: new Date().toISOString()
    }));
    setShowBanner(false);
    setShowPreferences(false);
  };

  const handlePreferenceChange = (cookieType: keyof typeof preferences) => {
    setPreferences(prev => ({
      ...prev,
      [cookieType]: cookieType === 'necessary' ? true : !prev[cookieType]
    }));
  };

  return (
    <>
      {/* Banner de cookies simplificado */}
      {showBanner && !showPreferences && (
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50 border-t border-gray-200 p-4 md:px-6 animate-slide-up">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center">
              <Cookie className="h-6 w-6 text-red-600 mr-3" />
              <p className="text-sm text-gray-600">
                Utilizamos cookies para mejorar su experiencia de navegación. 
                <Link to="/politica-cookies" className="text-red-600 hover:underline ml-1">
                  Más información
                </Link>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center md:justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={rejectNonEssential}
                className="text-xs md:text-sm"
              >
                Rechazar no esenciales
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPreferences(true)}
                className="text-xs md:text-sm"
              >
                Preferencias
              </Button>
              <Button
                size="sm"
                className="bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm"
                onClick={acceptAll}
              >
                Aceptar todas
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Diálogo de preferencias detallado */}
      <Dialog open={showPreferences} onOpenChange={setShowPreferences}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Preferencias de cookies</DialogTitle>
            <DialogDescription>
              Configure sus preferencias de cookies. Las cookies necesarias son esenciales para el funcionamiento básico del sitio.
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="general">
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="necessary">Necesarias</TabsTrigger>
              <TabsTrigger value="functional">Funcionales</TabsTrigger>
              <TabsTrigger value="analytics">Analíticas</TabsTrigger>
            </TabsList>
            
            <TabsContent value="general" className="space-y-4">
              <p className="text-sm text-gray-600">
                Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando visita nuestro sitio. Utilizamos diferentes tipos de cookies para diversos propósitos.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-3">
                  <Checkbox 
                    id="necessary" 
                    checked={preferences.necessary} 
                    disabled
                  />
                  <label htmlFor="necessary" className="font-medium text-sm cursor-default">
                    Cookies necesarias (no se pueden deshabilitar)
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox 
                    id="functional" 
                    checked={preferences.functional}
                    onCheckedChange={() => handlePreferenceChange('functional')}
                  />
                  <label htmlFor="functional" className="text-sm hover:text-gray-700 cursor-pointer">
                    Cookies funcionales
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox 
                    id="analytics" 
                    checked={preferences.analytics}
                    onCheckedChange={() => handlePreferenceChange('analytics')}
                  />
                  <label htmlFor="analytics" className="text-sm hover:text-gray-700 cursor-pointer">
                    Cookies analíticas
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox 
                    id="marketing" 
                    checked={preferences.marketing}
                    onCheckedChange={() => handlePreferenceChange('marketing')}
                  />
                  <label htmlFor="marketing" className="text-sm hover:text-gray-700 cursor-pointer">
                    Cookies de marketing
                  </label>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="necessary" className="space-y-4">
              <p className="text-sm text-gray-600">
                Las cookies necesarias son esenciales para la funcionalidad básica de nuestro sitio. Estas cookies garantizan que pueda navegar por nuestro sitio web y utilizar sus funciones. No pueden ser desactivadas.
              </p>
              <div className="space-y-3 border rounded-md p-4 bg-gray-50">
                <div className="flex justify-between">
                  <p className="font-medium text-sm">Cookie de sesión</p>
                  <span className="text-xs bg-gray-200 px-2 py-1 rounded">Necesaria</span>
                </div>
                <p className="text-xs text-gray-500">Duración: Sesión</p>
                <p className="text-xs text-gray-500">Propósito: Mantiene el estado de la sesión del usuario.</p>
              </div>
              <div className="space-y-3 border rounded-md p-4 bg-gray-50">
                <div className="flex justify-between">
                  <p className="font-medium text-sm">Cookie de consentimiento</p>
                  <span className="text-xs bg-gray-200 px-2 py-1 rounded">Necesaria</span>
                </div>
                <p className="text-xs text-gray-500">Duración: 1 año</p>
                <p className="text-xs text-gray-500">Propósito: Guarda sus preferencias de cookies.</p>
              </div>
            </TabsContent>
            
            <TabsContent value="functional" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-600">
                  Las cookies funcionales nos permiten recordar sus preferencias y ofrecerle funcionalidades mejoradas.
                </p>
                <Checkbox 
                  id="functional-tab" 
                  checked={preferences.functional}
                  onCheckedChange={() => handlePreferenceChange('functional')}
                />
              </div>
              <div className="space-y-3 border rounded-md p-4 bg-gray-50">
                <div className="flex justify-between">
                  <p className="font-medium text-sm">Preferencias de idioma</p>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Funcional</span>
                </div>
                <p className="text-xs text-gray-500">Duración: 1 año</p>
                <p className="text-xs text-gray-500">Propósito: Recuerda su idioma preferido.</p>
              </div>
            </TabsContent>
            
            <TabsContent value="analytics" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-600">
                  Las cookies analíticas nos ayudan a entender cómo interactúa con nuestro sitio, para mejorarlo.
                </p>
                <Checkbox 
                  id="analytics-tab" 
                  checked={preferences.analytics}
                  onCheckedChange={() => handlePreferenceChange('analytics')}
                />
              </div>
              <div className="space-y-3 border rounded-md p-4 bg-gray-50">
                <div className="flex justify-between">
                  <p className="font-medium text-sm">Google Analytics</p>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Analítica</span>
                </div>
                <p className="text-xs text-gray-500">Duración: 2 años</p>
                <p className="text-xs text-gray-500">Propósito: Recopila datos anónimos sobre el uso del sitio.</p>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowPreferences(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="outline"
              onClick={rejectNonEssential}
            >
              Solo esenciales
            </Button>
            <Button
              onClick={savePreferences}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Guardar preferencias
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CookieConsent;
