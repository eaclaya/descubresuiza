import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bell, Gift, AlertCircle, CheckCircle, Info, Calendar } from 'lucide-react';
import { useAuth } from '@/components/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  created_at: string;
  link?: string;
}

export const NotificationCenter = () => {
  const { user } = useAuth();

  const notifications: Notification[] = useMemo(() => {
    if (!user) return [];
    const now = new Date().toISOString();
    return [
      {
        id: 'welcome',
        title: 'Bienvenido a tu panel',
        message: 'Aquí verás confirmaciones de reservas y mensajes importantes.',
        type: 'info',
        read: false,
        created_at: now,
      },
      {
        id: 'profile',
        title: 'Mantén tus datos actualizados',
        message: 'Si cambias de email o teléfono, contáctanos para actualizar tu perfil.',
        type: 'warning',
        read: true,
        created_at: now,
      },
      {
        id: 'tours',
        title: 'Nuevos tours disponibles',
        message: 'Explora las últimas experiencias agregadas a Descubre Suiza.',
        type: 'offer',
        read: true,
        created_at: now,
      },
    ];
  }, [user]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'offer':
      case 'success':
        return Gift;
      case 'info':
        return Info;
      case 'warning':
        return AlertCircle;
      default:
        return CheckCircle;
    }
  };

  const getNotificationColors = (type: string) => {
    switch (type) {
      case 'offer':
        return {
          color: 'bg-purple-500',
          bgColor: 'bg-purple-50',
          borderColor: 'border-purple-200'
        };
      case 'success':
        return {
          color: 'bg-green-500',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200'
        };
      case 'info':
        return {
          color: 'bg-blue-500',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200'
        };
      case 'warning':
        return {
          color: 'bg-orange-500',
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-200'
        };
      default:
        return {
          color: 'bg-gray-500',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200'
        };
    }
  };

  if (!user) {
    return null;
  }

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
          {notifications.length === 0 ? (
            <div className="text-center py-8">
              <Bell className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500 mb-2">No tienes notificaciones</p>
              <p className="text-xs text-gray-400">
                Te notificaremos sobre ofertas especiales, confirmaciones de reservas y actualizaciones importantes
              </p>
            </div>
          ) : (
            notifications.map((notification) => {
              const IconComponent = getNotificationIcon(notification.type);
              const colors = getNotificationColors(notification.type);
              
              return (
                <div 
                  key={notification.id} 
                  className={`relative p-3 rounded-lg border transition-all duration-200 hover:shadow-sm ${colors.bgColor} ${colors.borderColor} ${notification.read ? '' : 'ring-2 ring-blue-200'}`}
                >
                  {!notification.read && (
                    <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-blue-500" />
                  )}
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${colors.color} bg-opacity-10`}>
                      <IconComponent className="h-4 w-4 text-current" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-gray-900">{notification.title}</p>
                        {notification.type === 'offer' && (
                          <Badge className="bg-purple-100 text-purple-700">Oferta</Badge>
                        )}
                        {notification.type === 'warning' && (
                          <Badge className="bg-orange-100 text-orange-700">Atención</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                        <Calendar className="h-3 w-3" />
                        {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true, locale: es })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {notifications.length > 0 && (
          <Button variant="ghost" size="sm" className="mt-3 text-sm text-gray-600">
            Marcar todo como leído
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
