
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  CreditCard, 
  MessageSquare, 
  MapPin, 
  Gift,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface ActivityItem {
  id: string;
  type: 'booking' | 'payment' | 'quote' | 'message' | 'offer';
  title: string;
  description: string;
  timestamp: Date;
  status?: 'completed' | 'pending' | 'failed';
  icon: React.ComponentType<any>;
  color: string;
}

export const ActivityTimeline = () => {
  // Simulamos datos de actividad - en una app real vendrían de la API
  const activities: ActivityItem[] = [
    {
      id: '1',
      type: 'offer',
      title: 'Nueva oferta personalizada',
      description: 'Tour privado a los Alpes Suizos - 2 días',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
      status: 'pending',
      icon: Gift,
      color: 'text-purple-600'
    },
    {
      id: '2',
      type: 'payment',
      title: 'Pago procesado',
      description: 'Tour Zúrich Histórico - CHF 450',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 día atrás
      status: 'completed',
      icon: CreditCard,
      color: 'text-green-600'
    },
    {
      id: '3',
      type: 'booking',
      title: 'Reserva confirmada',
      description: 'Tour Zúrich Histórico para 2 personas',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 días atrás
      status: 'completed',
      icon: Calendar,
      color: 'text-blue-600'
    },
    {
      id: '4',
      type: 'quote',
      title: 'Presupuesto solicitado',
      description: 'Tour personalizado en Appenzell',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 días atrás
      status: 'pending',
      icon: MessageSquare,
      color: 'text-orange-600'
    }
  ];

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-orange-500" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-700 text-xs">Completado</Badge>;
      case 'pending':
        return <Badge className="bg-orange-100 text-orange-700 text-xs">Pendiente</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-700 text-xs">Fallido</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-gray-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Clock className="h-5 w-5 text-red-600" />
          Actividad Reciente
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          {activities.map((activity, index) => (
            <div key={activity.id} className="relative flex items-start space-x-4 pb-4">
              {index !== activities.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-full bg-gray-200"></div>
              )}
              
              <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gray-50 border-2 border-white shadow-sm flex items-center justify-center ${activity.color}`}>
                <activity.icon className="h-5 w-5" />
              </div>
              
              <div className="flex-grow min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">
                    {activity.title}
                  </h4>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(activity.status)}
                    {getStatusBadge(activity.status)}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {activity.description}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {format(activity.timestamp, "dd MMM yyyy 'a las' HH:mm", { locale: es })}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <button className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors">
            Ver toda la actividad →
          </button>
        </div>
      </CardContent>
    </Card>
  );
};
