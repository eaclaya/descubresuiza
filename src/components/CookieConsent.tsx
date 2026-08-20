
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useTranslation } from 'react-i18next';

const CookieConsent = () => {
  const { t } = useTranslation();
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [cookiePreferences, setCookiePreferences] = useState({
    necessary: true, // Always true
    preferences: false,
    statistics: false,
    marketing: false,
  });

  // Comprobar si ya hay consentimiento almacenado
  useEffect(() => {
    const consentGiven = localStorage.getItem('cookieConsent');
    if (!consentGiven) {
      // Mostrar banner después de un pequeño retraso para mejor UX
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allConsent = {
      necessary: true,
      preferences: true,
      statistics: true,
      marketing: true,
    };
    setCookiePreferences(allConsent);
    saveConsent(allConsent);
    setShowBanner(false);
  };

  const handleAcceptNecessary = () => {
    const necessaryConsent = {
      necessary: true,
      preferences: false,
      statistics: false,
      marketing: false,
    };
    setCookiePreferences(necessaryConsent);
    saveConsent(necessaryConsent);
    setShowBanner(false);
  };

  const handleSavePreferences = () => {
    saveConsent(cookiePreferences);
    setShowSettings(false);
    setShowBanner(false);
  };

  const saveConsent = (preferences: typeof cookiePreferences) => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    // Aquí se implementaría la lógica para activar/desactivar cookies según preferencias
  };

  const toggleCookiePreference = (type: keyof typeof cookiePreferences) => {
    if (type === 'necessary') return; // No se puede cambiar
    setCookiePreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  return (
    <>
      {/* Banner principal de cookies */}
      {showBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-50 p-4 md:p-6">
          <div className="container mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">{t('cookieConsent.title')}</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  {t('cookieConsent.description')}
                  <Link to="/politica-cookies" className="text-red-600 hover:text-red-700 ml-1">
                    {t('cookieConsent.moreInformation')}
                  </Link>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowSettings(true)}
                >
                  {t('cookieConsent.customize')}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleAcceptNecessary}
                >
                  {t('cookieConsent.onlyNecessary')}
                </Button>
                <Button 
                  className="bg-red-600 hover:bg-red-700"
                  onClick={handleAcceptAll}
                >
                  {t('cookieConsent.acceptAll')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Diálogo de configuración detallada */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t('cookieConsent.preferencesTitle')}</DialogTitle>
          </DialogHeader>
          
          <Tabs defaultValue="info" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="info">{t('cookieConsent.informationTab')}</TabsTrigger>
              <TabsTrigger value="settings">{t('cookieConsent.settingsTab')}</TabsTrigger>
            </TabsList>
            
            <TabsContent value="info" className="py-4">
              <p className="text-gray-600 mb-4">
                {t('cookieConsent.informationDescription')}
              </p>
              
              <h4 className="font-semibold mb-2">{t('cookieConsent.typesTitle')}</h4>
              <ul className="space-y-2 mb-4">
                <li><strong>{t('cookieConsent.necessaryLabel')}:</strong> {t('cookieConsent.necessarySummary')}</li>
                <li><strong>{t('cookieConsent.preferencesLabel')}:</strong> {t('cookieConsent.preferencesSummary')}</li>
                <li><strong>{t('cookieConsent.statisticsLabel')}:</strong> {t('cookieConsent.statisticsSummary')}</li>
                <li><strong>{t('cookieConsent.marketingLabel')}:</strong> {t('cookieConsent.marketingSummary')}</li>
              </ul>
              
              <p className="text-sm text-gray-500">
                {t('cookieConsent.policyPrefix')} <Link to="/politica-cookies" className="text-red-600 hover:underline">{t('cookieConsent.policyLink')}</Link>.
              </p>
            </TabsContent>
            
            <TabsContent value="settings" className="py-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="necessary-cookies" className="font-semibold">{t('cookieConsent.necessaryCookies')}</Label>
                    <p className="text-sm text-gray-500">{t('cookieConsent.necessaryDescription')}</p>
                  </div>
                  <Switch id="necessary-cookies" checked disabled />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="preferences-cookies" className="font-semibold">{t('cookieConsent.preferenceCookies')}</Label>
                    <p className="text-sm text-gray-500">{t('cookieConsent.preferenceDescription')}</p>
                  </div>
                  <Switch 
                    id="preferences-cookies" 
                    checked={cookiePreferences.preferences}
                    onCheckedChange={() => toggleCookiePreference('preferences')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="statistics-cookies" className="font-semibold">{t('cookieConsent.statisticsCookies')}</Label>
                    <p className="text-sm text-gray-500">{t('cookieConsent.statisticsDescription')}</p>
                  </div>
                  <Switch 
                    id="statistics-cookies" 
                    checked={cookiePreferences.statistics}
                    onCheckedChange={() => toggleCookiePreference('statistics')}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="marketing-cookies" className="font-semibold">{t('cookieConsent.marketingCookies')}</Label>
                    <p className="text-sm text-gray-500">{t('cookieConsent.marketingDescription')}</p>
                  </div>
                  <Switch 
                    id="marketing-cookies" 
                    checked={cookiePreferences.marketing}
                    onCheckedChange={() => toggleCookiePreference('marketing')}
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSettings(false)}>
              {t('cookieConsent.cancel')}
            </Button>
            <Button className="bg-red-600 hover:bg-red-700" onClick={handleSavePreferences}>
              {t('cookieConsent.savePreferences')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CookieConsent;
