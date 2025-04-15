
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Settings, LogOut } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ReservationsList } from "@/components/dashboard/ReservationsList";
import { FavoritesList } from "@/components/dashboard/FavoritesList";
import { HistoryList } from "@/components/dashboard/HistoryList";
import { useReservations } from "@/hooks/use-reservations";
import { useFavoriteTours } from "@/hooks/use-favorite-tours";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, isAdmin, signOut, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("reservas");
  const [userName, setUserName] = useState<string>("");
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  const navigate = useNavigate();
  
  // Obtener reservas y favoritos usando nuestros hooks personalizados
  const { reservations, loading: loadingReservations, cancelReservation } = useReservations();
  const { favoriteTours, loading: loadingFavorites } = useFavoriteTours();

  // Filtrar reservas completadas para el historial
  const completedReservations = reservations.filter(res => res.status === "completada");
  
  useEffect(() => {
    // Obtener metadatos del usuario del objeto user
    if (user) {
      console.log("Datos del usuario:", user);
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
          <div className="flex flex-col md:flex-row md:gap-6">
            {/* Perfil del usuario */}
            <div className="md:w-1/4 mb-6 md:mb-0">
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl">Mi Perfil</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center">
                    <Avatar className="h-24 w-24 mb-4">
                      <AvatarImage src={avatarUrl} alt={userName} />
                      <AvatarFallback className="text-lg bg-red-100 text-red-600">
                        {userName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg font-semibold mb-1">{userName}</h3>
                    <p className="text-sm text-gray-500 mb-4">{user.email}</p>
                    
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
                    
                    {isAdmin && (
                      <div className="w-full mt-4 border-t pt-4">
                        <p className="text-sm font-semibold text-red-600 mb-3">Administración</p>
                        <div className="space-y-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full justify-start"
                            onClick={() => handleAdminNavigation("/admin/blog")}
                          >
                            Gestionar Blog
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full justify-start"
                            onClick={() => handleAdminNavigation("/admin/galeria")}
                          >
                            Gestionar Galería
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full justify-start"
                            onClick={() => handleAdminNavigation("/admin/configuracion")}
                          >
                            Configuración
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Contenido principal */}
            <div className="md:w-3/4">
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
