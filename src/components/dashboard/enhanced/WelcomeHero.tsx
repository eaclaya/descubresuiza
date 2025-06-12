
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  MapPin, 
  Calendar,
  Gift,
  Camera,
  Mountain,
  Plus
} from 'lucide-react';
import { useAuth } from '@/components/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useUserStats } from '@/hooks/useUserStats';

export const WelcomeHero = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const stats = useUserStats();

  const getTimeOfDay = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const getDisplayName = () => {
    if (user?.user_metadata?.first_name) {
      return user.user_metadata.first_name;
    }
    return 'Aventurero';
  };

  const getNextTourDate = () => {
    if (stats.upcomingReservations > 0) {
      return 'Próximamente';
    }
    return null;
  };

  const getWelcomeMessage = () => {
    if (stats.totalOrders === 0) {
      return 'Tu aventura suiza está a punto de comenzar. Descubre paisajes únicos y crea recuerdos inolvidables con nuestros tours personalizados.';
    }
    return 'Tu próxima aventura suiza te está esperando. Descubre paisajes únicos, vive experiencias inolvidables y crea recuerdos que durarán toda la vida.';
  };

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white shadow-2xl border-0">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-24 -translate-x-24"></div>
        <Mountain className="absolute top-4 right-4 h-32 w-32 text-white opacity-10" />
      </div>
      
      <CardContent className="relative p-8">
        <div className="flex flex-col lg:flex-row items-start justify-between">
          <div className="flex-grow">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-6 w-6 text-yellow-300" />
              <Badge className="bg-yellow-400 text-yellow-900 text-xs font-semibold">
                {stats.totalOrders > 0 ? 'Cliente Activo' : 'Nuevo Miembro'}
              </Badge>
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-bold mb-2 text-white">
              {getTimeOfDay()}, {getDisplayName()}
            </h1>
            
            <p className="text-red-100 text-lg mb-6 max-w-2xl">
              {getWelcomeMessage()}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-6">
              {getNextTourDate() && (
                <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-full px-4 py-2">
                  <Calendar className="h-4 w-4 text-white" />
                  <span className="text-sm font-medium text-white">
                    Próximo tour: {getNextTourDate()}
                  </span>
                </div>
              )}
              
              <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-full px-4 py-2">
                <MapPin className="h-4 w-4 text-white" />
                <span className="text-sm font-medium text-white">
                  {stats.completedTours} {stats.completedTours === 1 ? 'destino visitado' : 'destinos visitados'}
                </span>
              </div>
              
              <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-full px-4 py-2">
                <Gift className="h-4 w-4 text-white" />
                <span className="text-sm font-medium text-white">
                  {stats.loyaltyPoints} puntos acumulados
                </span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button 
                className="bg-white text-red-600 hover:bg-gray-100 font-semibold"
                onClick={() => navigate('/tours')}
              >
                <Camera className="h-4 w-4 mr-2" />
                {stats.totalOrders === 0 ? 'Descubrir Tours' : 'Explorar Tours'}
              </Button>
              
              {stats.totalOrders === 0 ? (
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-red-600 font-semibold"
                  onClick={() => navigate('/tours/personalizado')}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Tour Personalizado
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-red-600 font-semibold"
                  onClick={() => navigate('/dashboard?tab=admin-quotes')}
                >
                  <Gift className="h-4 w-4 mr-2" />
                  Ver Ofertas
                </Button>
              )}
            </div>
          </div>
          
          {/* Right side image/illustration placeholder */}
          <div className="hidden lg:flex items-center justify-center w-64 h-48 bg-white bg-opacity-10 rounded-2xl mt-4 lg:mt-0">
            <div className="text-center">
              <Mountain className="h-16 w-16 mx-auto mb-2 text-white opacity-60" />
              <p className="text-sm text-red-100">
                {stats.totalOrders === 0 ? '¡Tu primera aventura te espera!' : '¡Tu aventura te espera!'}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
