
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  Gift, 
  AlertCircle, 
  CheckCircle, 
  Info,
  X
} from 'lucide-react';

export const NotificationCenter = () => {
  const notifications = [
    {
      id: 1,
      icon: Gift,
      title: 'Nueva oferta personalizada',
      message: 'Tienes una oferta especial para tu próximo tour a Jungfraujoch',
      time: 'Hace 1 hora',
      type: 'offer',
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      unread: true
    },
    {
      id: 2,
      icon: CheckCircle,
      title: 'Reserva confirmada',
      message: 'Tu tour a Interlaken ha sido confirmado para el 20 de Enero',
      time: 'Hace 2 días',
      type: 'success',
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      unread: false
    },
    {
      id: 3,
      icon: Info,
      title: 'Recordatorio de preparación',
      message: 'No olvides llevar ropa de abrigo para tu tour de mañana',
      time: 'Hace 3 días',
      type: 'info',
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      unread: false
    },
    {
      id: 4,
      icon: AlertCircle,
      title: 'Cambio de horario',
      message: 'Tu tour ha sido reprogramado debido a condiciones climáticas',
      time: 'Hace 1 semana',
      type: 'warning',
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      unread: false
    }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-gray-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-blue-600" />
            Notificaciones
          </div>
          {unreadCount > 0 && (
            <Badge className="bg-red-500 text-white text-xs">
              {unreadCount} nuevas
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`relative p-3 rounded-lg border transition-all duration-200 hover:shadow-sm ${notification.bgColor} ${notification.borderColor} ${notification.unread ? 'ring-2 ring-blue-200' : ''}`}
            >
              {notification.unread && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
              
              <div className="flex items-start gap-3">
                <div className={`${notification.color} p-2 rounded-full text-white flex-shrink-0`}>
                  <notification.icon className="h-4 w-4" />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className={`font-medium text-sm text-gray-900 truncate ${notification.unread ? 'font-semibold' : ''}`}>
                    {notification.title}
                  </h4>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <Button variant="ghost" size="sm" className="text-xs text-gray-600 hover:text-gray-900">
              Marcar todas como leídas
            </Button>
            <Button variant="ghost" size="sm" className="text-xs text-blue-600 hover:text-blue-800">
              Ver todas
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
