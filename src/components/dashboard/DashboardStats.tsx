
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleCheckBig, Clock, MapPin, Star, User2 } from "lucide-react";

interface DashboardStatsProps {
  completedTours: number;
  upcomingTours: number;
  favoriteDestinations: {name: string; count: number}[];
  totalSpent?: number;
  averageRating?: number;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({
  completedTours,
  upcomingTours,
  favoriteDestinations,
  totalSpent,
  averageRating
}) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Tours Completados</CardTitle>
          <CircleCheckBig className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{completedTours}</div>
          <p className="text-xs text-muted-foreground">
            Experiencias vividas
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Próximos Tours</CardTitle>
          <Clock className="h-4 w-4 text-red-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{upcomingTours}</div>
          <p className="text-xs text-muted-foreground">
            Aventuras por venir
          </p>
        </CardContent>
      </Card>
      
      {totalSpent !== undefined && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invertido</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-red-600"
            >
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSpent.toLocaleString('es-ES', { style: 'currency', currency: 'CHF' })}</div>
            <p className="text-xs text-muted-foreground">
              En experiencias con nosotros
            </p>
          </CardContent>
        </Card>
      )}
      
      {averageRating !== undefined && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tu Valoración</CardTitle>
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">
              Promedio de tus calificaciones
            </p>
          </CardContent>
        </Card>
      )}

      <Card className="md:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle>Tus Destinos Favoritos</CardTitle>
          <CardDescription>
            Lugares que más has visitado o guardado como favoritos
          </CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          <div className="space-y-4">
            {favoriteDestinations.map((destination) => (
              <div key={destination.name} className="flex items-center">
                <MapPin className="mr-2 h-4 w-4 text-red-600" />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {destination.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {destination.count} {destination.count === 1 ? 'visita' : 'visitas'}
                  </p>
                </div>
              </div>
            ))}
            {favoriteDestinations.length === 0 && (
              <p className="text-sm text-muted-foreground italic">
                Aún no tienes destinos favoritos
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardStats;
