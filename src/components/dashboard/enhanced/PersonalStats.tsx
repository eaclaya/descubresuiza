
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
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
  // Datos de ejemplo - en una app real vendrían de la API
  const stats = {
    toursCompleted: 12,
    toursGoal: 20,
    favoriteDestinations: ['Zúrich', 'Berna', 'Lucerna'],
    totalSpent: 2450,
    loyaltyPoints: 340,
    nextReward: 500,
    averageRating: 4.8,
    totalReviews: 8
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
              <span className="text-2xl font-bold text-blue-900">{stats.toursCompleted}</span>
              <span className="text-sm text-blue-700">de {stats.toursGoal} tours</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <p className="text-sm text-blue-700">
              ¡Faltan solo {stats.toursGoal - stats.toursCompleted} tours para alcanzar tu meta anual!
            </p>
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
              <span className="text-2xl font-bold text-purple-900">{stats.loyaltyPoints}</span>
              <span className="text-sm text-purple-700">puntos</span>
            </div>
            <Progress value={loyaltyProgress} className="h-3" />
            <p className="text-sm text-purple-700">
              {stats.nextReward - stats.loyaltyPoints} puntos para tu próxima recompensa
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Spending Summary */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-emerald-100">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg text-green-800">
            <Calendar className="h-5 w-5" />
            Resumen Financiero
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
        </CardContent>
      </Card>

      {/* Favorite Destinations */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-50 to-red-100">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg text-orange-800">
            <Heart className="h-5 w-5" />
            Destinos Favoritos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {stats.favoriteDestinations.map((destination, index) => (
              <div key={destination} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-orange-600" />
                  <span className="text-sm font-medium text-orange-900">{destination}</span>
                </div>
                <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full">
                  #{index + 1}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
