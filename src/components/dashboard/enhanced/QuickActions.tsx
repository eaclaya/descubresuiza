
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  MessageSquare, 
  MapPin, 
  CreditCard, 
  Gift, 
  Search,
  Plus,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const QuickActions = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      icon: Search,
      title: 'Buscar Tours',
      description: 'Explora nuevos destinos',
      action: () => navigate('/tours'),
      color: 'bg-blue-500 hover:bg-blue-600',
      badge: 'Popular'
    },
    {
      icon: Calendar,
      title: 'Mis Reservas',
      description: 'Ver próximos viajes',
      action: () => navigate('/dashboard?tab=reservations'),
      color: 'bg-green-500 hover:bg-green-600',
      badge: null
    },
    {
      icon: Gift,
      title: 'Ofertas Personalizadas',
      description: 'Ofertas exclusivas para ti',
      action: () => navigate('/dashboard?tab=admin-quotes'),
      color: 'bg-purple-500 hover:bg-purple-600',
      badge: 'Nuevo'
    },
    {
      icon: MessageSquare,
      title: 'Contactar Soporte',
      description: 'Ayuda personalizada',
      action: () => navigate('/contacto'),
      color: 'bg-orange-500 hover:bg-orange-600',
      badge: null
    }
  ];

  return (
    <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-gray-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Plus className="h-5 w-5 text-red-600" />
          Acciones Rápidas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="ghost"
              className={`${action.color} text-white h-auto p-4 flex flex-col items-start space-y-2 relative group transition-all duration-200 hover:scale-105 hover:shadow-lg`}
              onClick={action.action}
            >
              {action.badge && (
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1">
                  {action.badge}
                </Badge>
              )}
              <action.icon className="h-6 w-6 mb-1" />
              <div className="text-left">
                <div className="font-semibold text-sm">{action.title}</div>
                <div className="text-xs opacity-90">{action.description}</div>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
