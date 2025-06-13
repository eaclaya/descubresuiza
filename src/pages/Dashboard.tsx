
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReservationsList from "@/components/dashboard/ReservationsList";
import FavoritesList from "@/components/dashboard/FavoritesList";
import ProfileEditor from "@/components/dashboard/ProfileEditor";
import { AdminQuotesList } from "@/components/dashboard/AdminQuotesList";
import { CustomerBenefits } from "@/components/dashboard/CustomerBenefits";
import PaymentVerification from "@/components/dashboard/PaymentVerification";
import NotificationsCenter from "@/components/dashboard/NotificationsCenter";
import DashboardStats from "@/components/dashboard/DashboardStats";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SwissProgressBar from "@/components/SwissProgressBar";
import { ArrowRight, CalendarClock, FileCheck, FileText, Mail, Gift, AlertCircle, Heart, User, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useReservations } from "@/hooks/use-reservations";
import { useQuotes } from "@/hooks/use-quotes";
import { useAdminQuotesForUser } from "@/hooks/useAdminQuotesForUser";
import QuotesList from "@/components/dashboard/QuotesList";
import { useFavoriteTours } from "@/hooks/use-favorite-tours";
import { toast } from "sonner";

// Import enhanced components
import { WelcomeHero } from "@/components/dashboard/enhanced/WelcomeHero";
import { QuickActions } from "@/components/dashboard/enhanced/QuickActions";
import { ActivityTimeline } from "@/components/dashboard/enhanced/ActivityTimeline";
import { PersonalStats } from "@/components/dashboard/enhanced/PersonalStats";
import { NotificationCenter } from "@/components/dashboard/enhanced/NotificationCenter";

const Dashboard = () => {
  const { t, i18n } = useTranslation();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Check for payment return parameters
  const paymentStatus = searchParams.get('payment');
  const sessionId = searchParams.get('session_id');
  const quoteId = searchParams.get('quote_id');

  // Hooks para traer datos reales de usuario autenticado
  const { reservations = [], loading: reservationsLoading, cancelReservation, error: reservationsError } = useReservations();
  const { quotes = [], isLoading: quotesLoading, error: quotesError } = useQuotes();
  const { adminQuotes } = useAdminQuotesForUser();
  const { 
    favoriteTours = [], 
    loading: favoritesLoading, 
    addToFavorites, 
    removeFromFavorites, 
    error: favoritesError 
  } = useFavoriteTours();

  // Handle payment return
  useEffect(() => {
    if (paymentStatus === 'success' && sessionId && quoteId) {
      toast.success('¡Pago realizado! Verificando estado...');
    } else if (paymentStatus === 'canceled') {
      toast.info('Pago cancelado. Puedes intentarlo nuevamente cuando lo desees.');
    }
  }, [paymentStatus, sessionId, quoteId]);

  // Estadísticas dinámicas (siempre en base a datos reales, sin mocks)
  const ownQuoteRequests = quotes?.length || 0;
  const ownQuotesReceived = quotes?.filter(q => !!q.response).length || 0;
  const ownUpcomingReservations =
    reservations?.filter(r => ["pendiente", "confirmada"].includes(r.status)).length || 0;
  const ownAdminQuotes = adminQuotes?.length || 0;
  const ownPendingAdminQuotes = adminQuotes?.filter(q => q.status === 'sent').length || 0;

  const handleScrollTo = (anchor: string) => {
    const el = document.getElementById(anchor);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Redirige a login si el usuario no está autenticado
  useEffect(() => {
    if (!loading && !user) navigate("/login", { replace: true });
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Cargando tu dashboard...</p>
        </div>
      </div>
    );
  }
  if (!user) return null;

  const isAdmin = user.user_metadata?.isAdmin;
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      <Helmet>
        <title>{t('userMenu.dashboard')} | Descubre Suiza</title>
        <meta name="description" content={t('dashboard.manageRequests')} />
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <Header />

      {/* Swiss Progress Bar */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-28 md:pt-32 pb-10">
        <div className="container mx-auto px-2 sm:px-4 lg:px-8 max-w-7xl">
          
          {/* Welcome Hero Section */}
          <div className="mb-8">
            <WelcomeHero />
          </div>

          {/* Admin Access Alert */}
          {isAdmin && (
            <div className="mb-6">
              <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
                        <Gift className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-amber-800">Acceso de Administrador</p>
                        <p className="text-sm text-amber-700">Gestiona ofertas y configuraciones del sistema</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="border-amber-600 text-amber-700 hover:bg-amber-100" asChild>
                        <Link to="/admin/quotes">Panel de Ofertas</Link>
                      </Button>
                      <Button className="bg-amber-600 hover:bg-amber-700 text-white" asChild>
                        <Link to="/admin">Dashboard Admin</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Payment Verification Component */}
          {paymentStatus === 'success' && sessionId && quoteId && (
            <div className="mb-6">
              <PaymentVerification 
                quoteId={quoteId}
                sessionId={sessionId}
                onPaymentVerified={() => {
                  // Clear URL parameters after verification
                  const newUrl = window.location.pathname + '?tab=admin-quotes';
                  window.history.replaceState({}, '', newUrl);
                  // Refresh quotes data
                  window.location.reload();
                }}
              />
            </div>
          )}

          {/* Quick Overview Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Quick Actions */}
            <div className="lg:col-span-1">
              <QuickActions />
            </div>
            
            {/* Activity Timeline */}
            <div className="lg:col-span-1">
              <ActivityTimeline />
            </div>
            
            {/* Notification Center */}
            <div className="lg:col-span-1">
              <NotificationCenter />
            </div>
          </div>

          {/* Personal Stats */}
          <div className="mb-8">
            <PersonalStats />
          </div>
          
          {/* Mostrar errores si existen */}
          {(reservationsError || quotesError || favoritesError) && (
            <div className="mb-6">
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-4">
                  <h3 className="text-red-800 font-medium mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Problemas de conexión detectados
                  </h3>
                  <ul className="text-red-700 text-sm space-y-1">
                    {reservationsError && <li>• Error cargando reservas: {reservationsError}</li>}
                    {quotesError && <li>• Error cargando presupuestos: {quotesError}</li>}
                    {favoritesError && <li>• Error cargando favoritos: {favoritesError}</li>}
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}
          
          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-10">
            {/* Tarjeta: Ofertas personalizadas */}
            <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-purple-50 hover:shadow-xl transition-all duration-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <Gift className="mr-2 h-4 w-4 text-purple-600" />
                  Ofertas Personalizadas
                </CardTitle>
                <CardDescription>Ofertas exclusivas para ti</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-purple-600">{ownAdminQuotes}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {ownPendingAdminQuotes} pendientes de pago
                </p>
                <Button variant="link" className="p-0 h-auto mt-2 text-purple-600" onClick={() => handleScrollTo("admin-quotes")}>
                  Ver Ofertas <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Tarjeta: Solicitudes de presupuesto */}
            <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-blue-50 hover:shadow-xl transition-all duration-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <FileText className="mr-2 h-4 w-4 text-blue-600" />
                  {t('dashboard.quoteRequests')}
                </CardTitle>
                <CardDescription>{t('dashboard.manageQuotes')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-blue-600">{quotesLoading ? "…" : ownQuoteRequests}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {(quotesLoading ? "…" : (ownQuoteRequests - ownQuotesReceived))} {t('dashboard.pendingResponses')}
                </p>
                <Button variant="link" className="p-0 h-auto mt-2 text-blue-600" onClick={() => handleScrollTo("quotes")}>
                  {t('dashboard.viewRequests')} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
            
            {/* Tarjeta: Presupuestos recibidos */}
            <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-green-50 hover:shadow-xl transition-all duration-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <FileCheck className="mr-2 h-4 w-4 text-green-600" />
                  {t('dashboard.quotesReceived')}
                </CardTitle>
                <CardDescription>{t('dashboard.customQuotes')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-green-600">{quotesLoading ? "…" : ownQuotesReceived}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {(quotesLoading ? "…" : quotes?.filter(q => q.response)?.length || 0)} {t('dashboard.newThisWeek')}
                </p>
                <Button variant="link" className="p-0 h-auto mt-2 text-green-600" onClick={() => handleScrollTo("quotes")}>
                  {t('dashboard.viewQuotes')} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
            
            {/* Tarjeta: Próximos tours */}
            <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-orange-50 hover:shadow-xl transition-all duration-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <CalendarClock className="mr-2 h-4 w-4 text-orange-600" />
                  {t('dashboard.upcomingTours')}
                </CardTitle>
                <CardDescription>{t('dashboard.pendingTours')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-orange-600">{reservationsLoading ? "…" : ownUpcomingReservations}</p>
                <Button variant="link" className="p-0 h-auto mt-2 text-orange-600" onClick={() => handleScrollTo("reservations")}>
                  {t('dashboard.viewDetails')} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Tabs principales con diseño mejorado */}
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <Tabs defaultValue={searchParams.get('tab') || "admin-quotes"} className="space-y-6">
              <TabsList className="grid grid-cols-2 md:grid-cols-7 gap-2 md:gap-4 w-full whitespace-nowrap overflow-x-auto bg-gray-100 p-2 rounded-xl">
                <TabsTrigger value="admin-quotes" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white rounded-lg font-medium transition-all duration-200">
                  Ofertas Personalizadas
                </TabsTrigger>
                <TabsTrigger value="reservations" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-lg font-medium transition-all duration-200">
                  {t('dashboard.myRequests')}
                </TabsTrigger>
                <TabsTrigger value="quotes" className="data-[state=active]:bg-green-500 data-[state=active]:text-white rounded-lg font-medium transition-all duration-200">
                  {t('dashboard.budgets')}
                </TabsTrigger>
                <TabsTrigger value="benefits" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white rounded-lg font-medium transition-all duration-200">
                  Mis Ventajas
                </TabsTrigger>
                <TabsTrigger value="favorites" className="data-[state=active]:bg-pink-500 data-[state=active]:text-white rounded-lg font-medium transition-all duration-200">
                  {t('dashboard.favorites')}
                </TabsTrigger>
                <TabsTrigger value="notifications" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white rounded-lg font-medium transition-all duration-200">
                  Notificaciones
                </TabsTrigger>
                <TabsTrigger value="profile" className="data-[state=active]:bg-red-500 data-[state=active]:text-white rounded-lg font-medium transition-all duration-200">
                  {t('dashboard.profile')}
                </TabsTrigger>
              </TabsList>

              {/* Ofertas Personalizadas */}
              <TabsContent value="admin-quotes" className="mt-6" id="admin-quotes">
                <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                    <Gift className="h-6 w-6 text-purple-600" />
                    Ofertas Personalizadas
                  </h2>
                  <AdminQuotesList />
                </div>
              </TabsContent>

              {/* Reservas */}
              <TabsContent value="reservations" className="mt-6" id="reservations">
                <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                    <CalendarClock className="h-6 w-6 text-blue-600" />
                    {t('dashboard.myRequests')}
                  </h2>
                  <ReservationsList 
                    reservations={reservations}
                    loading={reservationsLoading}
                    onCancelReservation={cancelReservation}
                  />
                </div>
              </TabsContent>

              {/* Presupuestos */}
              <TabsContent value="quotes" className="mt-6" id="quotes">
                <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                    <FileText className="h-6 w-6 text-green-600" />
                    {t('dashboard.budgets')}
                  </h2>
                  <QuotesList />
                </div>
              </TabsContent>

              {/* Beneficios del Cliente */}
              <TabsContent value="benefits" className="mt-6">
                <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                    <Gift className="h-6 w-6 text-orange-600" />
                    Mis Ventajas
                  </h2>
                  <CustomerBenefits />
                </div>
              </TabsContent>
              
              {/* Favoritos */}
              <TabsContent value="favorites" className="mt-6">
                <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                    <Heart className="h-6 w-6 text-pink-600" />
                    {t('dashboard.favorites')}
                  </h2>
                  <FavoritesList
                    favorites={favoriteTours}
                    loading={favoritesLoading}
                    onRemoveFavorite={removeFromFavorites}
                  />
                </div>
              </TabsContent>

              {/* Centro de Notificaciones */}
              <TabsContent value="notifications" className="mt-6">
                <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                  <NotificationsCenter />
                </div>
              </TabsContent>
              
              {/* Perfil */}
              <TabsContent value="profile" className="mt-6">
                <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                    <User className="h-6 w-6 text-red-600" />
                    {t('dashboard.profile')}
                  </h2>
                  <ProfileEditor />
                </div>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Enhanced Help/Contact Section */}
          <div className="mt-10">
            <Card className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 text-white shadow-2xl border-0 overflow-hidden relative">
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-32 translate-x-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full translate-y-24 -translate-x-24"></div>
              </div>
              <CardContent className="relative p-6 sm:p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold mb-2 flex items-center gap-2">
                      <Mail className="h-6 w-6" />
                      ¿Necesitas ayuda con tus reservas?
                    </h2>
                    <p className="text-red-100 mb-4">
                      Nuestro equipo de expertos está disponible 24/7 para asistirte en la planificación 
                      de tu próxima aventura suiza.
                    </p>
                    <div className="flex flex-wrap gap-2 text-sm">
                      <div className="bg-white bg-opacity-20 rounded-full px-3 py-1">
                        📞 Soporte telefónico
                      </div>
                      <div className="bg-white bg-opacity-20 rounded-full px-3 py-1">
                        💬 Chat en vivo
                      </div>
                      <div className="bg-white bg-opacity-20 rounded-full px-3 py-1">
                        📧 Email 24h
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <Button className="bg-white text-red-600 hover:bg-gray-100 font-semibold w-full sm:w-auto" asChild>
                      <Link to="/contacto" className="flex items-center justify-center">
                        <Mail className="mr-2 h-4 w-4" /> Contactar Ahora
                      </Link>
                    </Button>
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 font-semibold w-full sm:w-auto">
                      <Phone className="mr-2 h-4 w-4" /> 
                      +41 783091813
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
