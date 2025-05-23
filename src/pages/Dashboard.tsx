import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReservationsList from "@/components/dashboard/ReservationsList";
import FavoritesList from "@/components/dashboard/FavoritesList";
import ProfileEditor from "@/components/dashboard/ProfileEditor";
import NotificationsCenter from "@/components/dashboard/NotificationsCenter";
import DashboardStats from "@/components/dashboard/DashboardStats";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SwissProgressBar from "@/components/SwissProgressBar";
import { ArrowRight, CalendarClock, Clock, FileCheck, FileText, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useReservations } from "@/hooks/use-reservations";
import { useQuotes } from "@/hooks/use-quotes";
import QuotesList from "@/components/dashboard/QuotesList";
import { useFavoriteTours } from "@/hooks/use-favorite-tours";

const Dashboard = () => {
  const { t } = useTranslation();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // Hook para cargar reservas reales del usuario autenticado
  const { reservations, loading: reservationsLoading, cancelReservation } = useReservations();

  // Hook para cargar presupuestos reales del usuario autenticado
  const { quotes, isLoading: quotesLoading } = useQuotes();

  // Hook para cargar favoritos reales del usuario autenticado
  const { favoriteTours, loading: favoritesLoading } = useFavoriteTours();

  // Presupuestos reales
  const ownQuoteRequests = quotes?.length || 0;
  const ownQuotesReceived = quotes?.filter(q => !!q.response).length || 0;
  const ownUpcomingReservations =
    reservations?.filter(r => ["pendiente", "confirmada"].includes(r.status)).length || 0;

  useEffect(() => {
    // Si no está cargando y no hay usuario, redirigir a login
    if (!loading && !user) {
      navigate("/login", { replace: true });
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  // Si no hay usuario y ya no está cargando, no renderizamos el dashboard
  if (!user) {
    return null;
  }

  const isAdmin = user.user_metadata?.isAdmin;
  
  // Mock data updated only for demo, rest remains
  const mockFavorites = [
    {
      id: "tour-1",
      title: t("tours.zurich"),
      description: t("zurich.teaser"),
      image: "/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg",
      duration: "1 day",
      price: 0,
      addedAt: "2024-04-01",
      location: t("zurich.location")
    },
    {
      id: "tour-2",
      title: t("tours.alps"),
      description: t("alps.teaser"),
      image: "/lovable-uploads/87538494-5446-4c38-bf20-f2f8c9ffd9c6.jpg",
      duration: "2 days",
      price: 0,
      addedAt: "2024-04-05",
      location: t("alps.location")
    }
  ];
  const mockStats = {
    completedTours: 3,
    upcomingTours: 1,
    favoriteDestinations: [
      {name: "Zúrich", count: 2},
      {name: "Alpes", count: 1},
      {name: "Appenzell", count: 1}
    ],
    totalSpent: 0,
    averageRating: 4.8
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('userMenu.dashboard')} | Descubre Suiza</title>
        <meta name="description" content={t('dashboard.manageRequests')} />
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <Header />
      
      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{t('dashboard.welcome')} {user.user_metadata?.name || t('userMenu.profile')}</h1>
            <p className="text-gray-600">
              {t('dashboard.manageRequests')}
            </p>
            
            {isAdmin && (
              <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-800 font-medium">
                  {t('dashboard.adminAccess')}{" "}
                  <Link to="/admin" className="text-red-600 hover:underline">
                    {t('dashboard.goToAdminPanel')}
                  </Link>
                </p>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <FileText className="mr-2 h-4 w-4 text-red-600" />
                  {t('dashboard.quoteRequests')}
                </CardTitle>
                <CardDescription>{t('dashboard.manageQuotes')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{ownQuoteRequests}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {ownQuoteRequests - ownQuotesReceived} {t('dashboard.pendingResponses')}
                </p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" asChild>
                  <a href="#quotes">{t('dashboard.viewRequests')} <ArrowRight className="ml-1 h-4 w-4" /></a>
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <FileCheck className="mr-2 h-4 w-4 text-red-600" />
                  {t('dashboard.quotesReceived')}
                </CardTitle>
                <CardDescription>{t('dashboard.customQuotes')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{ownQuotesReceived}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {quotes?.filter(q => q.response)?.length || 0} {t('dashboard.newThisWeek')}
                </p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" asChild>
                  <a href="#quotes">{t('dashboard.viewQuotes')} <ArrowRight className="ml-1 h-4 w-4" /></a>
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <CalendarClock className="mr-2 h-4 w-4 text-red-600" />
                  {t('dashboard.upcomingTours')}
                </CardTitle>
                <CardDescription>{t('dashboard.pendingTours')}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{ownUpcomingReservations}</p>
                <p className="text-sm text-gray-500 mt-1"></p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" asChild>
                  <a href="#reservations">{t('dashboard.viewDetails')} <ArrowRight className="ml-1 h-4 w-4" /></a>
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* Tabs */}
          <Tabs defaultValue="reservations" className="space-y-6">
            <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <TabsTrigger value="reservations" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.myRequests')}
              </TabsTrigger>
              <TabsTrigger value="quotes" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.budgets')}
              </TabsTrigger>
              <TabsTrigger value="favorites" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.favorites')}
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.notifications')}
              </TabsTrigger>
              <TabsTrigger value="profile" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                {t('dashboard.profile')}
              </TabsTrigger>
            </TabsList>
            
            {/* Reservas */}
            <TabsContent value="reservations" className="mt-6" id="reservations">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">{t('dashboard.myRequests')}</h2>
                <ReservationsList 
                  reservations={reservations}
                  loading={reservationsLoading}
                  onCancelReservation={cancelReservation}
                />
              </div>
            </TabsContent>

            {/* Presupuestos */}
            <TabsContent value="quotes" className="mt-6" id="quotes">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">{t('dashboard.budgets')}</h2>
                <QuotesList />
              </div>
            </TabsContent>
            
            {/* Favoritos */}
            <TabsContent value="favorites" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">{t('dashboard.favorites')}</h2>
                <FavoritesList
                  favorites={favoriteTours}
                  loading={favoritesLoading}
                />
              </div>
            </TabsContent>
            
            {/* Notifications */}
            <TabsContent value="notifications" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">{t('dashboard.notifications')}</h2>
                <NotificationsCenter />
              </div>
            </TabsContent>
            
            {/* Profile */}
            <TabsContent value="profile" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">{t('dashboard.profile')}</h2>
                <ProfileEditor />
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-12 bg-gradient-to-r from-red-50 to-gray-50 rounded-xl p-6 border border-red-100">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-red-800 mb-2">{t('dashboard.helpWithBookings')}</h2>
                <p className="text-gray-600 mb-4 md:mb-0">
                  {t('dashboard.teamAvailable')}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-red-600 hover:bg-red-700" asChild>
                  <Link to="/contacto" className="flex items-center">
                    <Mail className="mr-2 h-4 w-4" /> {t('dashboard.contactUs')}
                  </Link>
                </Button>
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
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
