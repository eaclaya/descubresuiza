
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navigate, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Settings, LogOut, CreditCard, Calendar, User, Heart, BookOpen, Bell, ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ReservationsList } from "@/components/dashboard/ReservationsList";
import { FavoritesList } from "@/components/dashboard/FavoritesList";
import { HistoryList } from "@/components/dashboard/HistoryList";
import { useReservations } from "@/hooks/use-reservations";
import { useFavoriteTours } from "@/hooks/use-favorite-tours";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

const Dashboard = () => {
  const { user, isAdmin, signOut, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("reservas");
  const [userName, setUserName] = useState<string>("");
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  const navigate = useNavigate();
  const [memberSince, setMemberSince] = useState<string>("");
  const [userStats, setUserStats] = useState({
    totalTrips: 0,
    loyaltyPoints: 0,
    level: "Explorador"
  });
  const [notifications, setNotifications] = useState(3);
  
  // Obtener reservas y favoritos usando nuestros hooks personalizados
  const { reservations, loading: loadingReservations, cancelReservation } = useReservations();
  const { favoriteTours, loading: loadingFavorites, toggleFavorite } = useFavoriteTours();

  // Filtrar reservas completadas para el historial
  const completedReservations = reservations.filter(res => res.status === "completada");

  // Calcular próximo viaje
  const upcomingReservation = reservations
    .filter(res => res.status !== "cancelada" && res.status !== "completada")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
  
  useEffect(() => {
    // Obtener metadatos del usuario del objeto user
    if (user) {
      const metadata = user.user_metadata || {};
      const firstName = metadata.first_name || "";
      const lastName = metadata.last_name || "";
      const fullName = firstName && lastName ? `${firstName} ${lastName}` : "";
      
      // Establecer nombre de usuario (usar email como respaldo)
      setUserName(fullName || metadata.name || user.email || "Usuario");
      
      // Establecer URL de avatar si está disponible en los metadatos
      setAvatarUrl(metadata.avatar_url || "");

      // Establecer fecha de registro
      if (user.created_at) {
        const createdAt = new Date(user.created_at);
        setMemberSince(createdAt.toLocaleDateString('es-ES', { year: 'numeric', month: 'long' }));
      }

      // Calculamos estadísticas del usuario
      const totalTrips = completedReservations.length;
      const loyaltyPoints = totalTrips * 100;
      let level = "Explorador";
      
      if (loyaltyPoints >= 500) level = "Aventurero";
      if (loyaltyPoints >= 1000) level = "Viajero Experto";
      if (loyaltyPoints >= 2000) level = "Alpinista";
      if (loyaltyPoints >= 5000) level = "Embajador Suizo";
      
      setUserStats({
        totalTrips,
        loyaltyPoints,
        level
      });
    }
  }, [user, completedReservations.length]);
  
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
  };

  // Función para editar perfil
  const handleEditProfile = () => {
    navigate("/profile/edit");
  };

  // Función para navegar a la página de administración
  const handleAdminNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Mi Cuenta | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Gestiona tu perfil, reservas y preferencias en tu panel personal de Descubre Suiza." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:gap-6">
            {/* Perfil del usuario */}
            <div className="lg:w-1/4 mb-6 lg:mb-0 space-y-6">
              {/* Tarjeta de perfil */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl flex justify-between items-center">
                    Mi Perfil
                    <Badge 
                      variant="outline" 
                      className="ml-2 bg-gradient-to-r from-red-500 to-red-700 text-white border-0"
                    >
                      {userStats.level}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center">
                    <Avatar className="h-24 w-24 mb-4 border-2 border-red-100">
                      <AvatarImage src={avatarUrl} alt={userName} />
                      <AvatarFallback className="text-lg bg-red-100 text-red-600">
                        {userName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg font-semibold mb-1">{userName}</h3>
                    <p className="text-sm text-gray-500 mb-1">{user.email}</p>
                    <p className="text-xs text-gray-400 mb-4">Miembro desde {memberSince}</p>
                    
                    <div className="w-full mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Puntos de lealtad</span>
                        <span className="font-semibold">{userStats.loyaltyPoints}</span>
                      </div>
                      <Progress value={Math.min((userStats.loyaltyPoints / 1000) * 100, 100)} className="h-2" />
                    </div>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full mb-2"
                      onClick={handleEditProfile}
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      Editar Perfil
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={handleSignOut}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Cerrar Sesión
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              {/* Tarjeta de Estadísticas */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Mis Estadísticas</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableBody>
                      <TableRow>
                        <TableCell className="py-2 pl-0">Total de viajes</TableCell>
                        <TableCell className="py-2 text-right font-semibold">{userStats.totalTrips}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="py-2 pl-0">Puntos acumulados</TableCell>
                        <TableCell className="py-2 text-right font-semibold">{userStats.loyaltyPoints}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="py-2 pl-0">Nivel</TableCell>
                        <TableCell className="py-2 text-right font-semibold text-red-600">{userStats.level}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                  
                  <Button 
                    variant="link" 
                    className="w-full mt-2 text-sm" 
                    onClick={() => navigate("/lealtad")}
                  >
                    Ver programa de lealtad
                  </Button>
                </CardContent>
              </Card>
              
              {/* Menú del panel */}
              <Card>
                <CardContent className="p-0">
                  <nav className="space-y-1">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start rounded-none text-gray-700"
                      onClick={() => setActiveTab('reservas')}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      Mis Reservas
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start rounded-none text-gray-700"
                      onClick={() => setActiveTab('favoritos')}
                    >
                      <Heart className="mr-2 h-4 w-4" />
                      Favoritos
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start rounded-none text-gray-700"
                      onClick={() => setActiveTab('historial')}
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      Historial
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start rounded-none text-gray-700"
                      onClick={() => navigate('/notificaciones')}
                    >
                      <div className="flex justify-between items-center w-full">
                        <div className="flex items-center">
                          <Bell className="mr-2 h-4 w-4" />
                          Notificaciones
                        </div>
                        {notifications > 0 && (
                          <Badge className="bg-red-600">{notifications}</Badge>
                        )}
                      </div>
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start rounded-none text-gray-700"
                      onClick={() => navigate('/seguridad')}
                    >
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Seguridad
                    </Button>
                  </nav>
                </CardContent>
              </Card>
              
              {/* Panel de Admin (si es admin) */}
              {isAdmin && (
                <Card>
                  <CardHeader className="py-3 px-4">
                    <CardTitle className="text-sm text-red-600">Administración</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <nav className="space-y-1">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-none text-gray-700 text-sm"
                        onClick={() => handleAdminNavigation("/admin/blog")}
                      >
                        Gestionar Blog
                      </Button>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-none text-gray-700 text-sm"
                        onClick={() => handleAdminNavigation("/admin/galeria")}
                      >
                        Gestionar Galería
                      </Button>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-none text-gray-700 text-sm"
                        onClick={() => handleAdminNavigation("/admin/configuracion")}
                      >
                        Configuración
                      </Button>
                    </nav>
                  </CardContent>
                </Card>
              )}
            </div>
            
            {/* Contenido principal */}
            <div className="lg:w-3/4 space-y-6">
              {/* Próximo viaje (si existe) */}
              {upcomingReservation && (
                <Card className="bg-gradient-to-r from-red-50 to-white border-red-100">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center text-red-800">
                      <Calendar className="mr-2 h-5 w-5" />
                      Tu próximo viaje
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                      <img 
                        src={upcomingReservation.image} 
                        alt={upcomingReservation.title}
                        className="h-24 w-32 object-cover rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/placeholder.svg";
                        }}
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{upcomingReservation.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {new Date(upcomingReservation.date).toLocaleDateString('es-ES', { 
                            weekday: 'long',
                            day: 'numeric', 
                            month: 'long', 
                            year: 'numeric' 
                          })}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="bg-white">
                            {upcomingReservation.people} {upcomingReservation.people === 1 ? 'persona' : 'personas'}
                          </Badge>
                          <Badge variant="outline" className="bg-white">
                            {upcomingReservation.time}
                          </Badge>
                        </div>
                      </div>
                      <Button 
                        variant="default" 
                        className="shrink-0"
                        onClick={() => navigate(`/tours/${upcomingReservation.tour_id}`)}
                      >
                        Ver detalles
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Tabs para diferentes secciones */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full mb-6 grid grid-cols-3">
                  <TabsTrigger value="reservas">
                    Mis Reservas
                  </TabsTrigger>
                  <TabsTrigger value="favoritos">
                    Favoritos
                  </TabsTrigger>
                  <TabsTrigger value="historial">
                    Historial
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="reservas" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle>Mis Reservas</CardTitle>
                      <CardDescription>
                        Gestiona tus reservas actuales y próximas
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ReservationsList 
                        reservations={reservations.filter(res => res.status !== "completada")}
                        loading={loadingReservations}
                        onCancelReservation={cancelReservation}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>
                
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
                        onToggleFavorite={toggleFavorite} 
                      />
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="historial">
                  <Card>
                    <CardHeader>
                      <CardTitle>Historial de Viajes</CardTitle>
                      <CardDescription>
                        Tus experiencias pasadas con nosotros
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <HistoryList 
                        completedReservations={completedReservations}
                        loading={loadingReservations}
                      />
                    </CardContent>
                  </Card>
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
