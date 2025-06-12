
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  MapPin, 
  Star, 
  CreditCard, 
  Camera,
  Clock
} from 'lucide-react';

export const ActivityTimeline = () => {
  const activities = [
    {
      icon: Calendar,
      title: 'Tour a Interlaken confirmado',
      description: 'Reserva confirmada para el 20 de Enero',
      time: 'Hace 2 días',
      type: 'booking',
      color: 'bg-green-500'
    },
    {
      icon: Star,
      title: 'Reseña publicada',
      description: 'Calificaste tu tour a Zermatt con 5 estrellas',
      time: 'Hace 1 semana',
      type: 'review',
      color: 'bg-yellow-500'
    },
    {
      icon: CreditCard,
      title: 'Pago procesado',
      description: 'CHF 850 - Tour Glaciar Express',
      time: 'Hace 2 semanas',
      type: 'payment',
      color: 'bg-blue-500'
    },
    {
      icon: Camera,
      title: 'Fotos recibidas',
      description: 'Album de fotos profesionales de tu tour a Grindelwald',
      time: 'Hace 3 semanas',
      type: 'photos',
      color: 'bg-purple-500'
    },
    {
      icon: MapPin,
      title: 'Solicitud de presupuesto',
      description: 'Tour personalizado a los Alpes Suizos',
      time: 'Hace 1 mes',
      type: 'quote',
      color: 'bg-orange-500'
    }
  ];

  return (
    <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-gray-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Clock className="h-5 w-5 text-blue-600" />
          Actividad Reciente
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-80 overflow-y-auto">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`${activity.color} p-2 rounded-full text-white flex-shrink-0`}>
                <activity.icon className="h-4 w-4" />
              </div>
              <div className="flex-grow min-w-0">
                <h4 className="font-semibold text-sm text-gray-900 truncate">
                  {activity.title}
                </h4>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                  {activity.description}
                </p>
                <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
              </div>
              <Badge 
                variant="secondary" 
                className="text-xs bg-gray-100 text-gray-600 flex-shrink-0"
              >
                {activity.type}
              </Badge>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Mostrando las últimas 5 actividades
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
