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
import NotificationsCenter from "@/components/dashboard/NotificationsCenter";
import DashboardStats from "@/components/dashboard/DashboardStats";
import { AdminQuotesList } from "@/components/dashboard/AdminQuotesList";
import { CustomerBenefits } from "@/components/dashboard/CustomerBenefits";
import { PaymentVerification } from "@/components/dashboard/PaymentVerification";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SwissProgressBar from "@/components/SwissProgressBar";
import { ArrowRight, CalendarClock, Clock, FileCheck, FileText, Mail, Gift } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useReservations } from "@/hooks/use-reservations";
import { useQuotes } from "@/hooks/use-quotes";
import { useAdminQuotesForUser } from "@/hooks/useAdminQuotesForUser";
import QuotesList from "@/components/dashboard/QuotesList";
import { useFavoriteTours } from "@/hooks/use-favorite-tours";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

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
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        <span className="sr-only">{t("dashboard.loading")}</span>
      </div>
    );
  }
  if (!user) return null;

  // Nuevo: calcular el nombre amigable para el saludo
  let displayName =
    user.user_metadata?.name?.trim() ||
    user.user_metadata?.first_name?.trim() ||
    user.user_metadata?.last_name?.trim()
      ? [user.user_metadata?.first_name, user.user_metadata?.last_name].filter(Boolean).join(" ").trim()
      : "";
  if (!displayName) displayName = "Aventurero";

  const isAdmin = user.user_metadata?.isAdmin;
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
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
        <div className="container mx-auto px-2 sm:px-4 lg:px-8 max-w-4xl md:max-w-7xl">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">
              {t('dashboard.welcome')} {displayName}
            </h1>
            <p className="text-gray-600">{t('dashboard.manageRequests')}</p>
            {isAdmin && (
              <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-800 font-medium">
                  {t('dashboard.adminAccess')}{" "}
                  <Link to="/admin/quotes" className="text-red-600 hover:underline">
                    Panel de Ofertas
                  </Link>
                  {" | "}
                  <Link to="/admin" className="text-red-600 hover:underline">
                    {t('dashboard.goToAdminPanel')}
                  </Link>
                </p>
              </div>
            )}
          </div>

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
          
          {/* Mostrar errores si existen */}
          {(reservationsError || quotesError || favoritesError) && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <h3 className="text-red-800 font-medium mb-2">Problemas de conexión detectados:</h3>
              <ul className="text-red-700 text-sm space-y-1">
                {reservationsError && <li>• Error cargando reservas: {reservationsError}</li>}
                {quotesError && <li>• Error cargando presupuestos: {quotesError}</li>}
                {favoritesError && <li>• Error cargando favoritos: {favoritesError}</li>}
              </ul>
            </div>
          )}
          
          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-10">
            {/* Tarjeta: Ofertas personalizadas */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <Gift className="mr-2 h-4 w-4 text-red-600" />
                  Ofertas Personalizadas
                </CardTitle>
                <CardDescription>Ofertas exclusivas para ti</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{ownAdminQuotes}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {ownPendingAdminQuotes} pendientes de pago
                </p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" onClick={() => handleScrollTo("admin-quotes")}>
                  Ver Ofertas <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Tarjeta: Solicitudes de presupuesto */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <FileText className="mr-2 h-4 w-4 text-red-600" />
                  {t('dashboard.quoteRequests')}
                </CardTitle>
                <CardDescription>{t('dashboard.manageQuotes')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{quotesLoading ? "…" : ownQuoteRequests}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {(quotesLoading ? "…" : (ownQuoteRequests - ownQuotesReceived))} {t('dashboard.pendingResponses')}
                </p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" onClick={() => handleScrollTo("quotes")}>
                  {t('dashboard.viewRequests')} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
            
            {/* Tarjeta: Presupuestos recibidos */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <FileCheck className="mr-2 h-4 w-4 text-red-600" />
                  {t('dashboard.quotesReceived')}
                </CardTitle>
                <CardDescription>{t('dashboard.customQuotes')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{quotesLoading ? "…" : ownQuotesReceived}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {(quotesLoading ? "…" : quotes?.filter(q => q.response)?.length || 0)} {t('dashboard.newThisWeek')}
                </p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" onClick={() => handleScrollTo("quotes")}>
                  {t('dashboard.viewQuotes')} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
            
            {/* Tarjeta: Próximos tours */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <CalendarClock className="mr-2 h-4 w-4 text-red-600" />
                  {t('dashboard.upcomingTours')}
                </CardTitle>
                <CardDescription>{t('dashboard.pendingTours')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{reservationsLoading ? "…" : ownUpcomingReservations}</p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" onClick={() => handleScrollTo("reservations")}>
                  {t('dashboard.viewDetails')} <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Tabs principales */}
          <Tabs defaultValue={searchParams.get('tab') || "admin-quotes"} className="space-y-6">
            {/* ... keep existing code (tabs list) */}
            <TabsList className="grid grid-cols-2 md:grid-cols-6 gap-2 md:gap-4 w-full whitespace-nowrap overflow-x-auto">
              <TabsTrigger value="admin-quotes" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                Ofertas Personalizadas
              </TabsTrigger>
              <TabsTrigger value="reservations" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.myRequests')}
              </TabsTrigger>
              <TabsTrigger value="quotes" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.budgets')}
              </TabsTrigger>
              <TabsTrigger value="benefits" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                Mis Ventajas
              </TabsTrigger>
              <TabsTrigger value="favorites" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.favorites')}
              </TabsTrigger>
              <TabsTrigger value="profile" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.profile')}
              </TabsTrigger>
            </TabsList>

            {/* Ofertas Personalizadas */}
            <TabsContent value="admin-quotes" className="mt-6" id="admin-quotes">
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                <h2 className="text-xl md:text-2xl font-bold mb-4">Ofertas Personalizadas</h2>
                <AdminQuotesList />
              </div>
            </TabsContent>

            {/* Reservas */}
            <TabsContent value="reservations" className="mt-6" id="reservations">
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                <h2 className="text-xl md:text-2xl font-bold mb-4">{t('dashboard.myRequests')}</h2>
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
                <h2 className="text-xl md:text-2xl font-bold mb-4">{t('dashboard.budgets')}</h2>
                <QuotesList />
              </div>
            </TabsContent>

            {/* Beneficios del Cliente */}
            <TabsContent value="benefits" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                <h2 className="text-xl md:text-2xl font-bold mb-4">Mis Ventajas</h2>
                <CustomerBenefits />
              </div>
            </TabsContent>
            
            {/* Favoritos */}
            <TabsContent value="favorites" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                <h2 className="text-xl md:text-2xl font-bold mb-4">{t('dashboard.favorites')}</h2>
                <FavoritesList
                  favorites={favoriteTours}
                  loading={favoritesLoading}
                  onRemoveFavorite={removeFromFavorites}
                />
              </div>
            </TabsContent>
            
            {/* Perfil */}
            <TabsContent value="profile" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
                <h2 className="text-xl md:text-2xl font-bold mb-4">{t('dashboard.profile')}</h2>
                <ProfileEditor />
              </div>
            </TabsContent>
          </Tabs>

          {/* Bloque ayuda/contacto */}
          <div className="mt-10 bg-gradient-to-r from-red-50 to-gray-50 rounded-xl p-4 sm:p-6 border border-red-100">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg md:text-xl font-bold text-red-800 mb-2">{t('dashboard.helpWithBookings')}</h2>
                <p className="text-gray-600">{t('dashboard.teamAvailable')}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto">
                <Button className="bg-red-600 hover:bg-red-700 w-full sm:w-auto" asChild>
                  <Link to="/contacto" className="flex items-center">
                    <Mail className="mr-2 h-4 w-4" /> {t('dashboard.contactUs')}
                  </Link>
                </Button>
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 w-full sm:w-auto">
                  <Clock className="mr-2 h-4 w-4" /> 
                  +41 783091813
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
