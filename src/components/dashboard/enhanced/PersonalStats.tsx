
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  MapPin, 
  Heart, 
  Calendar,
  Award,
  Users,
  Clock,
  Star
} from 'lucide-react';

export const PersonalStats = () => {
  // Datos más realistas basados en un usuario típico
  const stats = {
    toursCompleted: 3,
    toursGoal: 6,
    favoriteDestinations: ['Interlaken', 'Zermatt', 'Grindelwald'],
    totalSpent: 1250,
    loyaltyPoints: 180,
    nextReward: 250,
    averageRating: 4.7,
    totalReviews: 3,
    savedAmount: 320,
    memberSince: '2024'
  };

  const progressPercentage = (stats.toursCompleted / stats.toursGoal) * 100;
  const loyaltyProgress = (stats.loyaltyPoints / stats.nextReward) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Tours Progress */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-indigo-100">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg text-blue-800">
            <TrendingUp className="h-5 w-5" />
            Progreso de Tours 2024
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-3xl font-bold text-blue-900">{stats.toursCompleted}</span>
              <span className="text-sm text-blue-700">de {stats.toursGoal} tours planeados</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <p className="text-sm text-blue-700">
              ¡Vas por buen camino! {stats.toursGoal - stats.toursCompleted} tours más para alcanzar tu meta.
            </p>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              Miembro desde {stats.memberSince}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Loyalty Points */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-50 to-pink-100">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg text-purple-800">
            <Award className="h-5 w-5" />
            Programa de Fidelidad
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-3xl font-bold text-purple-900">{stats.loyaltyPoints}</span>
              <span className="text-sm text-purple-700">puntos acumulados</span>
            </div>
            <Progress value={loyaltyProgress} className="h-3" />
            <p className="text-sm text-purple-700">
              {stats.nextReward - stats.loyaltyPoints} puntos para obtener tu próximo descuento del 10%
            </p>
            <Badge variant="secondary" className="bg-purple-100 text-purple-800">
              ¡Has ahorrado CHF {stats.savedAmount} este año!
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Spending Summary */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-emerald-100">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg text-green-800">
            <Calendar className="h-5 w-5" />
            Resumen de Inversión
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-900">CHF {stats.totalSpent.toLocaleString()}</div>
              <div className="text-sm text-green-700">Total invertido</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-900">CHF {Math.round(stats.totalSpent / stats.toursCompleted)}</div>
              <div className="text-sm text-green-700">Promedio por tour</div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-green-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-green-700">Próximo tour estimado:</span>
              <span className="font-semibold text-green-900">Febrero 2025</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Experiences & Reviews */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-50 to-red-100">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg text-orange-800">
            <Star className="h-5 w-5" />
            Mis Experiencias
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-900 flex items-center justify-center gap-1">
                  {stats.averageRating}
                  <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                </div>
                <div className="text-sm text-orange-700">Calificación promedio</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-900">{stats.totalReviews}</div>
                <div className="text-sm text-orange-700">Reseñas escritas</div>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-orange-800">Destinos favoritos:</h4>
              <div className="flex flex-wrap gap-1">
                {stats.favoriteDestinations.map((destination, index) => (
                  <Badge 
                    key={destination} 
                    variant="secondary" 
                    className="bg-orange-100 text-orange-800 text-xs"
                  >
                    {destination}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
