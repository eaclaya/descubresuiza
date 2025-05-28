
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, ShoppingCart, DollarSign, Mail, AlertTriangle, Clock } from 'lucide-react';
import { useRealAdminData } from '@/hooks/useRealAdminData';

const RealAdminStats = () => {
  const { analytics, loading, error, refresh } = useRealAdminData();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-gray-900 border-green-600 animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 bg-gray-700 rounded mb-2"></div>
              <div className="h-8 bg-gray-700 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="bg-red-900/30 border-red-600">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-red-400 font-semibold">Error al cargar datos</h3>
              <p className="text-red-300 text-sm">{error}</p>
            </div>
            <button 
              onClick={refresh}
              className="px-4 py-2 bg-red-700 hover:bg-red-600 text-white rounded"
            >
              Reintentar
            </button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analytics) {
    return null;
  }

  const stats = [
    {
      title: 'Usuarios Totales',
      value: analytics.users.total,
      subtitle: `${analytics.users.new} nuevos hoy`,
      icon: Users,
      color: 'text-blue-400',
    },
    {
      title: 'Órdenes Pendientes',
      value: analytics.orders.pending,
      subtitle: `${analytics.orders.total} total`,
      icon: ShoppingCart,
      color: 'text-yellow-400',
    },
    {
      title: 'Ingresos',
      value: `CHF ${analytics.orders.revenue.toLocaleString()}`,
      subtitle: `${analytics.orders.completed} órdenes`,
      icon: DollarSign,
      color: 'text-green-400',
    },
    {
      title: 'Contactos',
      value: analytics.activity.pendingContacts,
      subtitle: 'pendientes',
      icon: Mail,
      color: 'text-purple-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-gray-900 border-green-600">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="text-gray-500 text-xs">{stat.subtitle}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Actividad reciente */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-green-600">
          <CardHeader>
            <CardTitle className="text-green-400 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Órdenes Recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {analytics.activity.recentOrders.map((order, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-800 rounded">
                  <div>
                    <p className="text-green-400 font-medium">{order.customer_name || 'Cliente'}</p>
                    <p className="text-gray-400 text-sm">{order.tour_name}</p>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant="outline" 
                      className={
                        order.status === 'completed' ? 'border-green-500 text-green-400' :
                        order.status === 'pending' ? 'border-yellow-500 text-yellow-400' :
                        'border-gray-500 text-gray-400'
                      }
                    >
                      {order.status}
                    </Badge>
                    <p className="text-gray-500 text-xs">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
              {analytics.activity.recentOrders.length === 0 && (
                <p className="text-gray-500 text-center py-4">No hay órdenes recientes</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-green-600">
          <CardHeader>
            <CardTitle className="text-green-400 flex items-center">
              <Mail className="h-5 w-5 mr-2" />
              Contactos Recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {analytics.activity.recentContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-800 rounded">
                  <div>
                    <p className="text-green-400 font-medium">{contact.nombre}</p>
                    <p className="text-gray-400 text-sm">{contact.tour_interes || 'Consulta general'}</p>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant="outline" 
                      className={
                        contact.status === 'respondido' ? 'border-green-500 text-green-400' :
                        'border-yellow-500 text-yellow-400'
                      }
                    >
                      {contact.status}
                    </Badge>
                    <p className="text-gray-500 text-xs">
                      {new Date(contact.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
              {analytics.activity.recentContacts.length === 0 && (
                <p className="text-gray-500 text-center py-4">No hay contactos recientes</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tours populares */}
      <Card className="bg-gray-900 border-green-600">
        <CardHeader>
          <CardTitle className="text-green-400">Tours Más Populares</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {analytics.tours.popular.map((tour, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-800 rounded">
                <span className="text-green-400">{tour.title}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400">★ {tour.rating?.toFixed(1) || 'N/A'}</span>
                  <span className="text-gray-400">({tour.reviews_count} reviews)</span>
                </div>
              </div>
            ))}
            {analytics.tours.popular.length === 0 && (
              <p className="text-gray-500 text-center py-4">No hay datos de tours</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealAdminStats;
