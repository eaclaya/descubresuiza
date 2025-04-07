
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navigate, Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CalendarDays, Map, ClipboardList, Settings, Edit, ImagePlus, FileText, LogOut } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Dashboard = () => {
  const { user, isAdmin, signOut, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("reservas");
  const [userName, setUserName] = useState<string>("");
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  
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
      setUserName(fullName || user.email || "Usuario");
      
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
                    
                    <Button variant="outline" size="sm" className="w-full mb-2">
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
                          <Link to="/admin/blog">
                            <Button variant="outline" size="sm" className="w-full justify-start">
                              <FileText className="mr-2 h-4 w-4" />
                              Gestionar Blog
                            </Button>
                          </Link>
                          <Link to="/admin/galeria">
                            <Button variant="outline" size="sm" className="w-full justify-start">
                              <ImagePlus className="mr-2 h-4 w-4" />
                              Gestionar Galería
                            </Button>
                          </Link>
                          <Link to="/admin/configuracion">
                            <Button variant="outline" size="sm" className="w-full justify-start">
                              <Settings className="mr-2 h-4 w-4" />
                              Configuración
                            </Button>
                          </Link>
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
                  <TabsTrigger value="reservas" className="text-sm">
                    <ClipboardList className="h-4 w-4 mr-2" />
                    Mis Reservas
                  </TabsTrigger>
                  <TabsTrigger value="favoritos" className="text-sm">
                    <Map className="h-4 w-4 mr-2" />
                    Favoritos
                  </TabsTrigger>
                  <TabsTrigger value="historial" className="text-sm">
                    <CalendarDays className="h-4 w-4 mr-2" />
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
                      <div className="space-y-4">
                        <div className="p-4 border rounded-lg bg-white">
                          <div className="flex flex-col sm:flex-row justify-between mb-4">
                            <div>
                              <h3 className="font-semibold text-lg">Tour a Zermatt</h3>
                              <p className="text-sm text-gray-500">15 de Junio, 2023</p>
                            </div>
                            <div className="mt-2 sm:mt-0">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Confirmado
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="text-sm">
                              <p>2 personas</p>
                              <p className="font-semibold mt-1">Total: 299 CHF</p>
                            </div>
                            <div>
                              <Button variant="outline" size="sm" className="mr-2">Ver Detalles</Button>
                              <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50">Cancelar</Button>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-4 border rounded-lg bg-white">
                          <div className="flex flex-col sm:flex-row justify-between mb-4">
                            <div>
                              <h3 className="font-semibold text-lg">Experiencia en Interlaken</h3>
                              <p className="text-sm text-gray-500">22 de Julio, 2023</p>
                            </div>
                            <div className="mt-2 sm:mt-0">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                Pendiente
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="text-sm">
                              <p>1 persona</p>
                              <p className="font-semibold mt-1">Total: 159 CHF</p>
                            </div>
                            <div>
                              <Button variant="outline" size="sm" className="mr-2">Ver Detalles</Button>
                              <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50">Cancelar</Button>
                            </div>
                          </div>
                        </div>
                      </div>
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
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border rounded-lg overflow-hidden bg-white">
                          <div className="h-32 bg-gray-200 relative">
                            <img 
                              src="https://images.unsplash.com/photo-1531973576160-7125cd663d86" 
                              alt="Lucerna" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold">Visita a Lucerna</h3>
                            <p className="text-sm text-gray-500 mb-3">Duración: 1 día</p>
                            <div className="flex justify-between items-center">
                              <span className="font-semibold">149 CHF</span>
                              <Button size="sm">Ver Tour</Button>
                            </div>
                          </div>
                        </div>
                        
                        <div className="border rounded-lg overflow-hidden bg-white">
                          <div className="h-32 bg-gray-200 relative">
                            <img 
                              src="https://images.unsplash.com/photo-1593337201428-8c17dc1b109e" 
                              alt="Montreux" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold">Castillo de Chillon</h3>
                            <p className="text-sm text-gray-500 mb-3">Duración: Medio día</p>
                            <div className="flex justify-between items-center">
                              <span className="font-semibold">89 CHF</span>
                              <Button size="sm">Ver Tour</Button>
                            </div>
                          </div>
                        </div>
                      </div>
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
                      <div className="space-y-4">
                        <div className="p-4 border rounded-lg bg-white">
                          <div className="flex flex-col sm:flex-row justify-between mb-4">
                            <div>
                              <h3 className="font-semibold text-lg">Tour por Ginebra</h3>
                              <p className="text-sm text-gray-500">3 de Enero, 2023</p>
                            </div>
                            <div className="mt-2 sm:mt-0">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                Completado
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="text-sm">
                              <p>2 personas</p>
                              <p className="font-semibold mt-1">Total: 249 CHF</p>
                            </div>
                            <div>
                              <Button variant="outline" size="sm">Dejar Reseña</Button>
                            </div>
                          </div>
                        </div>
                      </div>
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
