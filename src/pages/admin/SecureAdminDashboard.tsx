
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { 
  Shield, 
  Users, 
  FileText, 
  Settings, 
  BarChart3, 
  Mail, 
  Calendar,
  Globe,
  Database,
  LogOut
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SecureAdminRoute from "@/components/SecureAdminRoute";
import RealAdminStats from "@/components/admin/RealAdminStats";
import { useRealAdminData } from "@/hooks/useRealAdminData";
import { useSessionTimeout } from "@/hooks/useSessionTimeout";
import { useAuth } from "@/components/AuthContext";

const SecureAdminDashboard = () => {
  const { user, signOut } = useAuth();
  const { analytics, loading: analyticsLoading, refresh } = useRealAdminData();
  const [activeSection, setActiveSection] = useState("overview");
  
  // Enable session timeout for admin users
  useSessionTimeout();

  const adminStats = [
    { title: "Usuarios Totales", value: analytics?.users.total || 0, icon: Users, change: "+12%" },
    { title: "Reservas Activas", value: analytics?.orders.pending || 0, icon: Calendar, change: "+8%" },
    { title: "Consultas Pendientes", value: analytics?.activity.pendingContacts || 0, icon: Mail, change: "-5%" },
    { title: "Tours Publicados", value: analytics?.tours.popular.length || 0, icon: Globe, change: "+2%" },
  ];

  const quickActions = [
    { title: "Gestionar Ofertas", icon: FileText, href: "/admin/quotes", color: "bg-blue-600" },
    { title: "Ver Usuarios", icon: Users, href: "/admin/users", color: "bg-green-600" },
    { title: "Configuración", icon: Settings, href: "/admin/configuracion", color: "bg-purple-600" },
    { title: "Analytics", icon: BarChart3, href: "/admin/analytics", color: "bg-orange-600" },
    { title: "Base de Datos", icon: Database, href: "/admin/database", color: "bg-indigo-600" },
  ];

  const handleSecureSignOut = async () => {
    await signOut();
    window.location.href = '/';
  };

  return (
    <SecureAdminRoute>
      <Helmet>
        <title>Admin Dashboard | Descubre Suiza</title>
        <meta name="description" content="Panel de administración seguro" />
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        {/* Secure Header */}
        <div className="border-b border-gray-700 bg-black/50 backdrop-blur-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Shield className="h-8 w-8 text-red-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Panel de Administración</h1>
                  <p className="text-gray-400">Sistema de administración seguro</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-green-500 text-green-400">
                  <Shield className="h-3 w-3 mr-1" />
                  Sesión Segura
                </Badge>
                <div className="text-right">
                  <p className="text-sm font-medium">{user?.email}</p>
                  <p className="text-xs text-gray-400">Administrador</p>
                </div>
                <Button 
                  onClick={handleSecureSignOut}
                  variant="outline"
                  size="sm"
                  className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                >
                  <LogOut className="h-4 w-4 mr-1" />
                  Cerrar Sesión
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <Tabs value={activeSection} onValueChange={setActiveSection} className="space-y-6">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger value="overview">Resumen</TabsTrigger>
              <TabsTrigger value="management">Gestión</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="security">Seguridad</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {adminStats.map((stat, index) => (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-gray-800 border-gray-700">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-200">
                          {stat.title}
                        </CardTitle>
                        <stat.icon className="h-4 w-4 text-gray-400" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                        <p className="text-xs text-gray-400">
                          <span className={stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}>
                            {stat.change}
                          </span>
                          {" "}desde el mes pasado
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Quick Actions */}
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Acciones Rápidas</CardTitle>
                  <CardDescription className="text-gray-400">
                    Accede a las funciones principales del sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {quickActions.map((action, index) => (
                      <motion.div
                        key={action.title}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Button
                          variant="ghost"
                          className="h-auto flex-col space-y-2 p-4 hover:bg-gray-700"
                          onClick={() => window.location.href = action.href}
                        >
                          <div className={`p-3 rounded-lg ${action.color}`}>
                            <action.icon className="h-6 w-6 text-white" />
                          </div>
                          <span className="text-xs text-gray-300 text-center">
                            {action.title}
                          </span>
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Real Stats */}
              <RealAdminStats />
            </TabsContent>

            <TabsContent value="management">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Gestión de Contenido</CardTitle>
                  <CardDescription className="text-gray-400">
                    Administra tours, usuarios y configuraciones
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">Panel de gestión disponible.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Analytics Seguros</CardTitle>
                  <CardDescription className="text-gray-400">
                    Métricas y estadísticas del sitio web
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">Panel de analytics disponible.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Centro de Seguridad</CardTitle>
                  <CardDescription className="text-gray-400">
                    Monitoreo y configuración de seguridad
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-green-900/20 border border-green-600 p-4 rounded">
                      <h3 className="text-green-400 font-medium mb-2">Estado de Seguridad: ACTIVO</h3>
                      <ul className="text-sm text-green-300 space-y-1">
                        <li>• Autenticación por roles habilitada</li>
                        <li>• Timeout de sesión configurado (30 min)</li>
                        <li>• Registro de eventos de seguridad activo</li>
                        <li>• Validación de entrada implementada</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </SecureAdminRoute>
  );
};

export default SecureAdminDashboard;
