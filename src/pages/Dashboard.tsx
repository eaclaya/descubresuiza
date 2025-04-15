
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
import { LoyaltyCard } from "@/components/dashboard/LoyaltyCard";
import { UserStatistics } from "@/components/dashboard/UserStatistics";
import { UpcomingTour } from "@/components/dashboard/UpcomingTour";
import { motion } from "framer-motion";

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
    level: "Explorador",
    nextLevel: "Aventurero",
    pointsToNextLevel: 500
  });
  const [notifications, setNotifications] = useState(3);
  
  // Obtener reservas y favoritos usando nuestros hooks personalizados
  const { reservations, loading: loadingReservations, cancelReservation } = useReservations();
  const { favoriteTours, loading: loadingFavorites, toggleFavorite } = useFavoriteTours();

  // Filtrar reservas completadas para el historial
  const completedReservations = reservations.filter(res => res.status === "completada");
  const pendingReservations = reservations.filter(res => res.status !== "completada" && res.status !== "cancelada");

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
      let nextLevel = "Aventurero";
      let pointsToNextLevel = 500;
      
      if (loyaltyPoints >= 500) {
        level = "Aventurero";
        nextLevel = "Viajero Experto";
        pointsToNextLevel = 1000 - loyaltyPoints;
      }
      if (loyaltyPoints >= 1000) {
        level = "Viajero Experto";
        nextLevel = "Alpinista";
        pointsToNextLevel = 2000 - loyaltyPoints;
      }
      if (loyaltyPoints >= 2000) {
        level = "Alpinista";
        nextLevel = "Embajador Suizo";
        pointsToNextLevel = 5000 - loyaltyPoints;
      }
      if (loyaltyPoints >= 5000) {
        level = "Embajador Suizo";
        nextLevel = "";
        pointsToNextLevel = 0;
      }
      
      setUserStats({
        totalTrips,
        loyaltyPoints,
        level,
        nextLevel,
        pointsToNextLevel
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

  // Calcular porcentaje para el nivel de lealtad
  const calculateLoyaltyProgress = () => {
    if (userStats.level === "Embajador Suizo") return 100;
    
    const levelThresholds = {
      "Explorador": { min: 0, max: 500 },
      "Aventurero": { min: 500, max: 1000 },
      "Viajero Experto": { min: 1000, max: 2000 },
      "Alpinista": { min: 2000, max: 5000 }
    };
    
    const currentLevelInfo = levelThresholds[userStats.level as keyof typeof levelThresholds];
    if (!currentLevelInfo) return 0;
    
    const { min, max } = currentLevelInfo;
    const range = max - min;
    const pointsInLevel = userStats.loyaltyPoints - min;
    
    return Math.round((pointsInLevel / range) * 100);
  };
  
  // Calcular cuántas personas ha llevado en total a los tours
  const calculateTotalPeople = () => {
    return completedReservations.reduce((total, reservation) => total + reservation.people, 0);
  };

  // Contenedor de animación para elementos
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col"
    >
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
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="lg:w-1/4 mb-6 lg:mb-0 space-y-6"
            >
              {/* Tarjeta de perfil */}
              <motion.div variants={item}>
                <Card className="overflow-hidden">
                  <div className="h-24 bg-gradient-to-r from-red-600 to-red-800 relative">
                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                      <Avatar className="h-24 w-24 border-4 border-white">
                        <AvatarImage src={avatarUrl} alt={userName} />
                        <AvatarFallback className="text-lg bg-red-100 text-red-600">
                          {userName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                  
                  <CardContent className="pt-16 pb-4 text-center">
                    <h3 className="text-lg font-semibold mb-1">{userName}</h3>
                    <p className="text-sm text-gray-500 mb-1">{user.email}</p>
                    <p className="text-xs text-gray-400 mb-4">Miembro desde {memberSince}</p>
                    
                    <div className="flex justify-center space-x-3 mt-4">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={handleEditProfile}
                        className="flex-1"
                      >
                        <Settings className="mr-1 h-4 w-4" />
                        Perfil
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={handleSignOut}
                        className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <LogOut className="mr-1 h-4 w-4" />
                        Salir
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              
              {/* Tarjeta de lealtad */}
              <motion.div variants={item}>
                <LoyaltyCard 
                  level={userStats.level}
                  points={userStats.loyaltyPoints}
                  progress={calculateLoyaltyProgress()}
                  nextLevel={userStats.nextLevel || undefined}
                  pointsToNextLevel={userStats.pointsToNextLevel || undefined}
                />
              </motion.div>
              
              {/* Estadísticas de usuario */}
              <motion.div variants={item}>
                <UserStatistics 
                  totalTrips={userStats.totalTrips}
                  totalDestinations={1}
                  totalPeople={calculateTotalPeople()}
                  upcomingTrips={pendingReservations.length}
                />
              </motion.div>
              
              {/* Menú del panel */}
              <motion.div variants={item}>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Navegación</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <nav className="space-y-1">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-none text-gray-700 hover:bg-red-50 hover:text-red-700"
                        onClick={() => setActiveTab('reservas')}
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        Mis Reservas
                      </Button>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-none text-gray-700 hover:bg-red-50 hover:text-red-700"
                        onClick={() => setActiveTab('favoritos')}
                      >
                        <Heart className="mr-2 h-4 w-4" />
                        Favoritos
                      </Button>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-none text-gray-700 hover:bg-red-50 hover:text-red-700"
                        onClick={() => setActiveTab('historial')}
                      >
                        <BookOpen className="mr-2 h-4 w-4" />
                        Historial
                      </Button>
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start rounded-none text-gray-700 hover:bg-red-50 hover:text-red-700"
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
                        className="w-full justify-start rounded-none text-gray-700 hover:bg-red-50 hover:text-red-700"
                        onClick={() => navigate('/seguridad')}
                      >
                        <ShieldCheck className="mr-2 h-4 w-4" />
                        Seguridad
                      </Button>
                    </nav>
                  </CardContent>
                </Card>
              </motion.div>
              
              {/* Panel de Admin (si es admin) */}
              {isAdmin && (
                <motion.div variants={item}>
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
                </motion.div>
              )}
            </motion.div>
            
            {/* Contenido principal */}
            <div className="lg:w-3/4 space-y-6">
              {/* Próximo viaje (si existe) */}
              {upcomingReservation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <UpcomingTour tour={upcomingReservation} />
                </motion.div>
              )}

              {/* Tabs para diferentes secciones */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full mb-6 grid grid-cols-3">
                  <TabsTrigger value="reservas" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
                    Mis Reservas
                  </TabsTrigger>
                  <TabsTrigger value="favoritos" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
                    Favoritos
                  </TabsTrigger>
                  <TabsTrigger value="historial" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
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
    </motion.div>
  );
};

export default Dashboard;
