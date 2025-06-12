
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  Award, 
  MapPin, 
  Star,
  Wallet,
  Calendar,
  Trophy,
  Target
} from 'lucide-react';
import { useUserStats } from '@/hooks/useUserStats';
import { Skeleton } from '@/components/ui/skeleton';

export const PersonalStats = () => {
  const stats = useUserStats();

  if (stats.loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="shadow-lg border-0">
            <CardHeader className="pb-3">
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16 mb-2" />
              <Skeleton className="h-3 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Calcular progreso hacia próximo nivel de fidelidad
  const nextLevelPoints = Math.ceil(stats.loyaltyPoints / 100) * 100 + 100;
  const progressToNext = ((stats.loyaltyPoints % 100) / 100) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Progreso de Tours */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-blue-50 hover:shadow-xl transition-all duration-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-medium flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              <span className="text-blue-900">Progreso de Tours 2024</span>
            </div>
            <Badge className="bg-blue-100 text-blue-800 text-xs">
              {stats.completedTours > 0 ? 'Activo' : 'Nuevo'}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-4">
            <span className="text-4xl font-bold text-blue-600">{stats.completedTours}</span>
            <span className="text-gray-500 ml-2">
              {stats.completedTours === 0 ? 'tours por completar' : 
               stats.completedTours === 1 ? 'tour completado' : 'tours completados'}
            </span>
          </div>
          
          {stats.completedTours === 0 ? (
            <p className="text-sm text-gray-600 text-center">
              ¡Comienza tu aventura suiza! Explora nuestros tours disponibles.
            </p>
          ) : (
            <>
              <Progress value={Math.min((stats.completedTours / 6) * 100, 100)} className="mb-2" />
              <p className="text-sm text-gray-600 text-center">
                {stats.completedTours < 6 
                  ? `${6 - stats.completedTours} tours más para alcanzar el nivel oro`
                  : '¡Felicidades! Has alcanzado el nivel oro'
                }
              </p>
            </>
          )}
        </CardContent>
      </Card>

      {/* Programa de Fidelidad */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-purple-50 hover:shadow-xl transition-all duration-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-medium flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-purple-600" />
              <span className="text-purple-900">Programa de Fidelidad</span>
            </div>
            {stats.memberSince && (
              <Badge className="bg-purple-100 text-purple-800 text-xs">
                Miembro desde {stats.memberSince}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-4">
            <span className="text-4xl font-bold text-purple-600">{stats.loyaltyPoints}</span>
            <span className="text-gray-500 ml-2">puntos acumulados</span>
          </div>
          
          {stats.loyaltyPoints === 0 ? (
            <p className="text-sm text-gray-600 text-center">
              Acumula puntos con cada tour reservado. ¡1 punto por cada CHF gastado!
            </p>
          ) : (
            <>
              <Progress value={progressToNext} className="mb-2" />
              <p className="text-sm text-gray-600 text-center">
                {100 - (stats.loyaltyPoints % 100)} puntos para obtener tu próximo descuento del 10%
              </p>
              {stats.totalSpent > 0 && (
                <p className="text-xs text-green-600 text-center mt-2">
                  ¡Has ahorrado CHF {Math.floor(stats.loyaltyPoints / 100) * 10} este año!
                </p>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Resumen de Inversión */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-green-50 hover:shadow-xl transition-all duration-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-medium flex items-center">
            <Wallet className="mr-2 h-5 w-5 text-green-600" />
            <span className="text-green-900">Resumen de Inversión</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="text-center">
              <span className="text-3xl font-bold text-green-600">
                CHF {stats.totalSpent.toFixed(0)}
              </span>
              <p className="text-sm text-gray-500">Total invertido</p>
            </div>
            
            {stats.totalOrders > 0 ? (
              <>
                <div className="text-center">
                  <span className="text-xl font-semibold text-gray-700">
                    CHF {stats.averageSpent.toFixed(0)}
                  </span>
                  <p className="text-xs text-gray-500">Promedio por tour</p>
                </div>
                
                {stats.upcomingReservations > 0 && (
                  <p className="text-xs text-blue-600 text-center">
                    Próximo tour estimado: En proceso
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm text-gray-600 text-center">
                Aún no has realizado ninguna reserva. ¡Explora nuestras ofertas!
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Mis Experiencias */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-yellow-50 hover:shadow-xl transition-all duration-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-medium flex items-center">
            <Star className="mr-2 h-5 w-5 text-yellow-600" />
            <span className="text-yellow-900">Mis Experiencias</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {stats.totalReviews > 0 ? (
            <div className="space-y-3">
              <div className="text-center">
                <span className="text-3xl font-bold text-yellow-600">
                  {stats.averageRating.toFixed(1)}
                </span>
                <p className="text-sm text-gray-500">Calificación promedio</p>
              </div>
              
              <div className="text-center">
                <span className="text-xl font-semibold text-gray-700">
                  {stats.totalReviews}
                </span>
                <p className="text-xs text-gray-500">
                  {stats.totalReviews === 1 ? 'Reseña escrita' : 'Reseñas escritas'}
                </p>
              </div>
              
              {stats.favoritesCount > 0 && (
                <p className="text-xs text-pink-600 text-center">
                  {stats.favoritesCount} {stats.favoritesCount === 1 ? 'destino favorito' : 'destinos favoritos'}
                </p>
              )}
            </div>
          ) : (
            <div className="text-center">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-600">
                ¡Completa tu primer tour para comenzar a acumular experiencias!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
