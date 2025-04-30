
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ReservationsList } from "@/components/dashboard/ReservationsList";
import { FavoritesList } from "@/components/dashboard/FavoritesList";
import { ProfileEditor } from "@/components/dashboard/ProfileEditor";
import { NotificationsCenter } from "@/components/dashboard/NotificationsCenter";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SwissProgressBar from "@/components/SwissProgressBar";
import { ArrowRight, CalendarClock, Clock, FileCheck, FileText, Mail, User } from "lucide-react";

const Dashboard = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Si no está cargando y no hay usuario, redirigir a login
    if (!isLoading && !user) {
      navigate("/login", { replace: true });
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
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

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Mi Cuenta | Descubre Suiza</title>
        <meta name="description" content="Gestiona tus reservas, favoritos y perfil en Descubre Suiza." />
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
            <h1 className="text-3xl font-bold mb-2">Bienvenido/a, {user.user_metadata?.name || "Usuario"}</h1>
            <p className="text-gray-600">
              Gestiona tus solicitudes de presupuesto, favoritos y actualiza tus datos desde aquí.
            </p>
            
            {isAdmin && (
              <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-800 font-medium">
                  Tienes acceso de administrador.{" "}
                  <Link to="/admin" className="text-red-600 hover:underline">
                    Ir al panel de administración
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
                  Solicitudes de presupuesto
                </CardTitle>
                <CardDescription>Gestiona tus solicitudes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">3</p>
                <p className="text-sm text-gray-500 mt-1">2 pendientes de respuesta</p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" asChild>
                  <Link to="#requests">Ver solicitudes <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <FileCheck className="mr-2 h-4 w-4 text-red-600" />
                  Presupuestos recibidos
                </CardTitle>
                <CardDescription>Presupuestos personalizados</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">2</p>
                <p className="text-sm text-gray-500 mt-1">1 nuevo esta semana</p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" asChild>
                  <Link to="#quotes">Ver presupuestos <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium flex items-center">
                  <CalendarClock className="mr-2 h-4 w-4 text-red-600" />
                  Próximos tours
                </CardTitle>
                <CardDescription>Tours pendientes de realizar</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">1</p>
                <p className="text-sm text-gray-500 mt-1">Tour Zúrich - 15/06/2025</p>
                <Button variant="link" className="p-0 h-auto mt-2 text-red-600" asChild>
                  <Link to="#upcoming">Ver detalles <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
          
          <Tabs defaultValue="reservations" className="space-y-6">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <TabsTrigger value="reservations" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                Mis Solicitudes
              </TabsTrigger>
              <TabsTrigger value="favorites" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                Favoritos
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                Notificaciones
              </TabsTrigger>
              <TabsTrigger value="profile" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-800">
                Perfil
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="reservations" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">Mis solicitudes de presupuesto</h2>
                <ReservationsList />
              </div>
            </TabsContent>
            
            <TabsContent value="favorites" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">Mis Tours Favoritos</h2>
                <FavoritesList />
              </div>
            </TabsContent>
            
            <TabsContent value="notifications" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">Centro de Notificaciones</h2>
                <NotificationsCenter />
              </div>
            </TabsContent>
            
            <TabsContent value="profile" className="mt-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-6">Editar mi Perfil</h2>
                <ProfileEditor />
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-12 bg-gradient-to-r from-red-50 to-gray-50 rounded-xl p-6 border border-red-100">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-red-800 mb-2">¿Necesitas ayuda con tus reservas?</h2>
                <p className="text-gray-600 mb-4 md:mb-0">
                  Nuestro equipo está disponible para resolver cualquier duda sobre tus tours o solicitudes de presupuesto.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-red-600 hover:bg-red-700" asChild>
                  <Link to="/contacto" className="flex items-center">
                    <Mail className="mr-2 h-4 w-4" /> Contáctanos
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
