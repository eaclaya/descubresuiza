
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import { Globe, Settings, Bell, Shield, Save } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const AdminConfiguracion = () => {
  const { user, isAdmin } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("general");

  // Ejemplo de estados para configuraciones
  const [siteTitle, setSiteTitle] = useState("Descubre Suiza");
  const [siteDescription, setSiteDescription] = useState("Tours y experiencias únicas en Suiza");
  const [contactEmail, setContactEmail] = useState("info@descubresuiza.com");
  const [contactPhone, setContactPhone] = useState("+41 123 456 789");
  const [socialLinks, setSocialLinks] = useState({
    facebook: "https://facebook.com/descubresuiza",
    instagram: "https://instagram.com/descubresuiza",
    twitter: "https://twitter.com/descubresuiza"
  });
  const [enableComments, setEnableComments] = useState(true);
  const [enableNotifications, setEnableNotifications] = useState(true);
  const [moderationEnabled, setModerationEnabled] = useState(true);

  // Si el usuario no está autenticado o no es admin, redirigir
  if (!user || !isAdmin) {
    return <Navigate to="/" replace />;
  }

  const handleSaveGeneral = () => {
    toast({
      title: "Configuración guardada",
      description: "La configuración general ha sido actualizada correctamente."
    });
  };

  const handleSaveNotifications = () => {
    toast({
      title: "Configuración de notificaciones guardada",
      description: "Los ajustes de notificaciones han sido actualizados."
    });
  };

  const handleSaveSeguridad = () => {
    toast({
      title: "Configuración de seguridad guardada",
      description: "Los ajustes de seguridad han sido actualizados."
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Configuración | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Panel de configuración para administrar los ajustes del sitio de Descubre Suiza." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Configuración del Sitio</h1>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="general" className="flex items-center">
                <Settings className="w-4 h-4 mr-2" />
                General
              </TabsTrigger>
              <TabsTrigger value="notificaciones" className="flex items-center">
                <Bell className="w-4 h-4 mr-2" />
                Notificaciones
              </TabsTrigger>
              <TabsTrigger value="seguridad" className="flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                Seguridad
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="general">
              <Card>
                <CardHeader>
                  <CardTitle>Configuración General</CardTitle>
                  <CardDescription>
                    Administra la información básica y la apariencia de tu sitio.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Información del Sitio</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="site-title">Título del Sitio</Label>
                        <Input 
                          id="site-title" 
                          value={siteTitle} 
                          onChange={(e) => setSiteTitle(e.target.value)} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="site-tagline">Descripción Corta</Label>
                        <Input 
                          id="site-tagline" 
                          value={siteDescription} 
                          onChange={(e) => setSiteDescription(e.target.value)} 
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Información de Contacto</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contact-email">Email de Contacto</Label>
                        <Input 
                          id="contact-email" 
                          type="email" 
                          value={contactEmail} 
                          onChange={(e) => setContactEmail(e.target.value)} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact-phone">Teléfono de Contacto</Label>
                        <Input 
                          id="contact-phone" 
                          value={contactPhone} 
                          onChange={(e) => setContactPhone(e.target.value)} 
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Redes Sociales</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="facebook">Facebook</Label>
                        <Input 
                          id="facebook" 
                          value={socialLinks.facebook} 
                          onChange={(e) => setSocialLinks({...socialLinks, facebook: e.target.value})} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="instagram">Instagram</Label>
                        <Input 
                          id="instagram" 
                          value={socialLinks.instagram} 
                          onChange={(e) => setSocialLinks({...socialLinks, instagram: e.target.value})} 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="twitter">Twitter</Label>
                        <Input 
                          id="twitter" 
                          value={socialLinks.twitter} 
                          onChange={(e) => setSocialLinks({...socialLinks, twitter: e.target.value})} 
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">SEO</h3>
                    <div className="space-y-2">
                      <Label htmlFor="meta-description">Meta Descripción</Label>
                      <Textarea 
                        id="meta-description" 
                        placeholder="Descripción para motores de búsqueda" 
                        className="h-24"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="keywords">Palabras Clave</Label>
                      <Input 
                        id="keywords" 
                        placeholder="suiza, tours, alpes, viajes, experiencias" 
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="ml-auto bg-red-600 hover:bg-red-700" 
                    onClick={handleSaveGeneral}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Guardar Cambios
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="notificaciones">
              <Card>
                <CardHeader>
                  <CardTitle>Configuración de Notificaciones</CardTitle>
                  <CardDescription>
                    Administra cómo y cuándo se envían notificaciones a usuarios y administradores.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Notificaciones del Blog</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Comentarios en artículos</p>
                        <p className="text-sm text-gray-500">
                          Recibe notificaciones cuando los usuarios comenten en artículos del blog.
                        </p>
                      </div>
                      <Switch 
                        checked={enableComments} 
                        onCheckedChange={setEnableComments} 
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Notificaciones de suscripción</p>
                        <p className="text-sm text-gray-500">
                          Enviar correos automáticos a los suscriptores cuando se publique un nuevo artículo.
                        </p>
                      </div>
                      <Switch 
                        checked={enableNotifications} 
                        onCheckedChange={setEnableNotifications} 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Notificaciones de Reservas</h3>
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Email para notificaciones de reservas</Label>
                      <Input 
                        id="admin-email" 
                        type="email" 
                        placeholder="reservas@descubresuiza.com" 
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Confirmación automática</p>
                        <p className="text-sm text-gray-500">
                          Enviar automáticamente email de confirmación cuando se realice una reserva.
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Recordatorio previo</p>
                        <p className="text-sm text-gray-500">
                          Enviar recordatorio 24h antes de la fecha reservada.
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Plantillas de Email</h3>
                    <div className="space-y-2">
                      <Label htmlFor="email-confirmation">Plantilla de Confirmación</Label>
                      <Textarea 
                        id="email-confirmation" 
                        placeholder="Contenido del email de confirmación" 
                        className="h-32"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="ml-auto bg-red-600 hover:bg-red-700" 
                    onClick={handleSaveNotifications}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Guardar Configuración
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="seguridad">
              <Card>
                <CardHeader>
                  <CardTitle>Configuración de Seguridad</CardTitle>
                  <CardDescription>
                    Administra la seguridad de tu sitio y protege tu contenido.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Protección de Contenido</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Moderación de comentarios</p>
                        <p className="text-sm text-gray-500">
                          Revisar y aprobar comentarios antes de que se publiquen.
                        </p>
                      </div>
                      <Switch 
                        checked={moderationEnabled} 
                        onCheckedChange={setModerationEnabled} 
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Filtro de spam</p>
                        <p className="text-sm text-gray-500">
                          Bloquear comentarios que parezcan spam.
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Protección de formularios</p>
                        <p className="text-sm text-gray-500">
                          Usar reCAPTCHA para proteger formularios de contacto y reservas.
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Auditoría y Registros</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Registro de actividad</p>
                        <p className="text-sm text-gray-500">
                          Mantener un registro de la actividad de los administradores en el sistema.
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Alertas de seguridad</p>
                        <p className="text-sm text-gray-500">
                          Recibir alertas cuando ocurran intentos de inicio de sesión sospechosos.
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Copias de Seguridad</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Copias de seguridad automáticas</p>
                          <p className="text-sm text-gray-500">
                            Realizar copia de seguridad diaria de la base de datos y contenido.
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      Realizar copia de seguridad manual
                    </Button>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="ml-auto bg-red-600 hover:bg-red-700" 
                    onClick={handleSaveSeguridad}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Guardar Configuración
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminConfiguracion;
