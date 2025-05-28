
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useAuth } from "@/components/AuthContext";
import { Navigate } from "react-router-dom";
import { 
  Shield, 
  Users, 
  FileText, 
  Settings, 
  BarChart3, 
  Mail, 
  Calendar,
  Globe,
  Eye,
  Lock,
  Database
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AdminDashboard = () => {
  const { user, loading, isAdmin } = useAuth();
  const [activeSection, setActiveSection] = useState("overview");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/" replace />;
  }

  const adminStats = [
    { title: "Usuarios Totales", value: "1,234", icon: Users, change: "+12%" },
    { title: "Reservas Activas", value: "89", icon: Calendar, change: "+8%" },
    { title: "Consultas Pendientes", value: "23", icon: Mail, change: "-5%" },
    { title: "Tours Publicados", value: "15", icon: Globe, change: "+2%" },
  ];

  const quickActions = [
    { title: "Gestionar Ofertas", icon: FileText, href: "/admin/quotes", color: "bg-blue-600" },
    { title: "Ver Usuarios", icon: Users, href: "/admin/users", color: "bg-green-600" },
    { title: "Configuración", icon: Settings, href: "/admin/configuracion", color: "bg-purple-600" },
    { title: "Analytics", icon: BarChart3, href: "/admin/analytics", color: "bg-orange-600" },
    { title: "Base de Datos", icon: Database, href: "/admin/database", color: "bg-indigo-600" },
    { title: "Galería", icon: Eye, href: "/admin/galeria", color: "bg-pink-600" },
  ];

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | Descubre Suiza</title>
        <meta name="description" content="Panel de administración avanzado" />
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        {/* Header */}
        <div className="border-b border-gray-700 bg-black/50 backdrop-blur-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Shield className="h-8 w-8 text-red-500" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Admin Console</h1>
                  <p className="text-gray-400">Sistema de administración avanzado</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-red-500 text-red-400">
                  <Lock className="h-3 w-3 mr-1" />
                  Acceso Seguro
                </Badge>
                <div className="text-right">
                  <p className="text-sm font-medium">{user.email}</p>
                  <p className="text-xs text-gray-400">Super Administrador</p>
                </div>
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
              <TabsTrigger value="system">Sistema</TabsTrigger>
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
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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
                  <p className="text-gray-300">Panel de gestión en desarrollo...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Analytics Avanzados</CardTitle>
                  <CardDescription className="text-gray-400">
                    Métricas y estadísticas del sitio web
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">Panel de analytics en desarrollo...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="system">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Configuración del Sistema</CardTitle>
                  <CardDescription className="text-gray-400">
                    Configuraciones avanzadas y mantenimiento
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">Panel de sistema en desarrollo...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
