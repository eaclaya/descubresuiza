
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navigate, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Settings, LogOut, UserCircle2, Bell, Heart, CalendarRange } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ReservationsList } from "@/components/dashboard/ReservationsList";
import { FavoritesList } from "@/components/dashboard/FavoritesList";
import { HistoryList } from "@/components/dashboard/HistoryList";
import { useReservations } from "@/hooks/use-reservations";
import { useFavoriteTours } from "@/hooks/use-favorite-tours";
import DashboardStats from "@/components/dashboard/DashboardStats";
import NotificationsCenter from "@/components/dashboard/NotificationsCenter";
import { SITE_DOMAIN } from "@/utils/constants";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

const Dashboard = () => {
  const { user, isAdmin, signOut, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [userName, setUserName] = useState<string>("");
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Datos para el panel de control
  const { reservations, loading: loadingReservations, cancelReservation } = useReservations();
  const { favoriteTours, loading: loadingFavorites, removeFavorite } = useFavoriteTours();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loadingNotifications, setLoadingNotifications] = useState(true);

  // Filtrar reservas completadas para el historial
  const completedReservations = reservations.filter(res => res.status === "completada");
  const upcomingReservations = reservations.filter(res => res.status !== "completada");
  
  // Estadísticas del usuario
  const favoriteDestinations = [
    { name: "Zúrich", count: 3 },
    { name: "Alpes Suizos", count: 2 },
    { name: "Lago Lemán", count: 1 },
    { name: "Appenzell", count: 1 }
  ];
  
  // Datos para las notificaciones de ejemplo
  useEffect(() => {
    const loadNotifications = async () => {
      setLoadingNotifications(true);
      
      try {
        // Aquí normalmente cargarías notificaciones reales de la base de datos
        // Por ahora usamos datos de ejemplo
        const mockNotifications = [
          {
            id: "1",
            title: "Próximo tour confirmado",
            message: "Tu reserva para el Tour de Zúrich ha sido confirmada para el 15 de mayo.",
            type: "success",
            date: "Hace 2 días",
            read: false
          },
          {
            id: "2",
            title: "Recordatorio de viaje",
            message: "No olvides que tu tour por los Alpes Suizos comienza en 3 días. Recuerda llevar ropa abrigada.",
            type: "upcoming",
            date: "Hace 1 día",
            read: false
          },
          {
            id: "3",
            title: "Nueva oferta especial",
            message: "Hemos lanzado una promoción exclusiva para nuestros clientes recurrentes. ¡20% de descuento en tu próximo tour!",
            type: "info",
            date: "Hace 1 semana",
            read: true
          },
          {
            id: "4",
            title: "Actualizamos nuestras políticas",
            message: "Hay cambios importantes en nuestras políticas de cancelación. Por favor revisa los términos y condiciones actualizados.",
            type: "warning",
            date: "Hace 2 semanas",
            read: true
          }
        ];
        
        setNotifications(mockNotifications);
      } catch (error) {
        console.error("Error al cargar notificaciones:", error);
      } finally {
        setLoadingNotifications(false);
      }
    };
    
    loadNotifications();
  }, []);
  
  useEffect(() => {
    // Obtener metadatos del usuario del objeto user
    if (user) {
      // Extraer metadatos del usuario
      const metadata = user.user_metadata || {};
      const firstName = metadata.first_name || "";
      const lastName = metadata.last_name || "";
      const fullName = firstName && lastName ? `${firstName} ${lastName}` : "";
      
      // Establecer nombre de usuario (usar email como respaldo)
      setUserName(fullName || metadata.name || user.email || "Usuario");
      
      // Establecer URL de avatar si está disponible en los metadatos
      setAvatarUrl(metadata.avatar_url || "");
    }
  }, [user]);
  
  // Mostrar mensaje de carga mientras se verifica la autenticación
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }
  
  // Si el usuario no está autenticado, redirigir al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Función para manejar el cierre de sesión
  const handleSignOut = async () => {
    await signOut();
    // La redirección se maneja automáticamente por el AuthContext
  };

  // Función para editar perfil
  const handleEditProfile = () => {
    navigate("/profile/edit");
  };

  // Función para navegar a la página de administración
  const handleAdminNavigation = (path: string) => {
    navigate(path);
  };
  
  // Funciones para gestionar notificaciones
  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
    toast({
      title: "Notificación marcada como leída",
      duration: 2000
    });
  };
  
  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
    toast({
      title: "Todas las notificaciones marcadas como leídas",
      duration: 2000
    });
  };
  
  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter(notification => notification.id !== id));
    toast({
      title: "Notificación eliminada",
      duration: 2000
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Mi Cuenta | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Gestiona tu perfil, reservas y preferencias en tu panel personal de Descubre Suiza." 
        />
        <link rel="canonical" href={`${SITE_DOMAIN}/dashboard`} />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Perfil del usuario - Sidebar */}
            <aside className="md:w-1/4 lg:w-1/5">
              <div className="space-y-6 sticky top-24">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center">
                      <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage src={avatarUrl} alt={userName} />
                        <AvatarFallback className="text-lg bg-red-100 text-red-600">
                          {userName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="text-lg font-semibold mb-1">{userName}</h3>
                      <p className="text-sm text-gray-500 mb-4">{user.email}</p>
                      
                      <div className="w-full space-y-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full flex items-center justify-start"
                          onClick={handleEditProfile}
                        >
                          <Settings className="mr-2 h-4 w-4" />
                          Editar Perfil
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full flex items-center justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={handleSignOut}
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Cerrar Sesión
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Admin links */}
                {isAdmin && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-red-600">Administración</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-full justify-start"
                        onClick={() => handleAdminNavigation("/admin/blog")}
                      >
                        Gestionar Blog
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-full justify-start"
                        onClick={() => handleAdminNavigation("/admin/galeria")}
                      >
                        Gestionar Galería
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-full justify-start"
                        onClick={() => handleAdminNavigation("/admin/configuracion")}
                      >
                        Configuración
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </aside>
            
            {/* Contenido principal */}
            <div className="md:w-3/4 lg:w-4/5">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full mb-6 grid grid-cols-4">
                  <TabsTrigger value="overview" className="flex items-center">
                    <UserCircle2 className="h-4 w-4 mr-2 hidden sm:block" />
                    Resumen
                  </TabsTrigger>
                  <TabsTrigger value="reservas" className="flex items-center">
                    <CalendarRange className="h-4 w-4 mr-2 hidden sm:block" />
                    Mis Reservas
                  </TabsTrigger>
                  <TabsTrigger value="favoritos" className="flex items-center">
                    <Heart className="h-4 w-4 mr-2 hidden sm:block" />
                    Favoritos
                  </TabsTrigger>
                  <TabsTrigger value="notificaciones" className="flex items-center">
                    <Bell className="h-4 w-4 mr-2 hidden sm:block" />
                    Notificaciones
                  </TabsTrigger>
                </TabsList>
                
                {/* Tab de Resumen */}
                <TabsContent value="overview" className="mt-0 space-y-6">
                  <div className="grid gap-6">
                    <DashboardStats
                      completedTours={completedReservations.length}
                      upcomingTours={upcomingReservations.length}
                      favoriteDestinations={favoriteDestinations}
                      totalSpent={2850}
                      averageRating={4.8}
                    />
                    
                    {/* Próximas Reservas (Vista breve) */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                          <CardTitle>Próximas Reservas</CardTitle>
                          <CardDescription>Tus tours que vienen pronto</CardDescription>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setActiveTab("reservas")}
                          className="text-sm"
                        >
                          Ver todas
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <ReservationsList 
                          reservations={upcomingReservations.slice(0, 2)}
                          loading={loadingReservations}
                          onCancelReservation={cancelReservation}
                          compact={true}
                        />
                        {!loadingReservations && upcomingReservations.length === 0 && (
                          <p className="text-center text-sm text-muted-foreground py-4">
                            No tienes reservas próximas
                          </p>
                        )}
                      </CardContent>
                    </Card>
                    
                    {/* Favoritos (Vista breve) */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                          <CardTitle>Tours Favoritos</CardTitle>
                          <CardDescription>Tus experiencias guardadas</CardDescription>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setActiveTab("favoritos")}
                          className="text-sm"
                        >
                          Ver todos
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <FavoritesList 
                          favorites={favoriteTours.slice(0, 2)} 
                          loading={loadingFavorites} 
                          compact={true}
                          onRemoveFavorite={removeFavorite}
                        />
                        {!loadingFavorites && favoriteTours.length === 0 && (
                          <p className="text-center text-sm text-muted-foreground py-4">
                            No tienes tours favoritos
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                {/* Tab de Reservas */}
                <TabsContent value="reservas">
                  <Card>
                    <CardHeader>
                      <CardTitle>Mis Reservas</CardTitle>
                      <CardDescription>
                        Gestiona tus reservas actuales y próximas
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ReservationsList 
                        reservations={upcomingReservations}
                        loading={loadingReservations}
                        onCancelReservation={cancelReservation}
                      />
                      
                      {!loadingReservations && upcomingReservations.length === 0 && (
                        <div className="text-center py-10">
                          <h3 className="text-lg font-medium text-gray-900 mb-2">No tienes reservas programadas</h3>
                          <p className="text-gray-500 max-w-md mx-auto mb-6">
                            Explora nuestros tours y reserva tu próxima aventura en Suiza.
                          </p>
                          <Button 
                            onClick={() => navigate('/tours')} 
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Explorar Tours
                          </Button>
                        </div>
                      )}
                      
                      {upcomingReservations.length > 0 && (
                        <div className="mt-8 pt-6 border-t">
                          <h3 className="text-lg font-medium mb-4">Historial de Tours</h3>
                          <HistoryList 
                            completedReservations={completedReservations}
                            loading={loadingReservations}
                          />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
                
                {/* Tab de Favoritos */}
                <TabsContent value="favoritos">
                  <Card>
                    <CardHeader>
                      <CardTitle>Mis Favoritos</CardTitle>
                      <CardDescription>
                        Tours y experiencias que has guardado para más tarde
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <FavoritesList 
                        favorites={favoriteTours} 
                        loading={loadingFavorites}
                        onRemoveFavorite={removeFavorite}
                      />
                      
                      {!loadingFavorites && favoriteTours.length === 0 && (
                        <div className="text-center py-10">
                          <h3 className="text-lg font-medium text-gray-900 mb-2">Aún no has añadido favoritos</h3>
                          <p className="text-gray-500 max-w-md mx-auto mb-6">
                            Explora nuestros tours y guarda tus favoritos para acceder rápidamente a ellos después.
                          </p>
                          <Button 
                            onClick={() => navigate('/tours')} 
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Explorar Tours
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
                
                {/* Tab de Notificaciones */}
                <TabsContent value="notificaciones">
                  <NotificationsCenter
                    notifications={notifications}
                    onMarkAsRead={handleMarkAsRead}
                    onMarkAllAsRead={handleMarkAllAsRead}
                    onDeleteNotification={handleDeleteNotification}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
