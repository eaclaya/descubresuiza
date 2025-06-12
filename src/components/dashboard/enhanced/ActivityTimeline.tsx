
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Clock,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { useUserActivity } from '@/hooks/useUserActivity';
import { Skeleton } from '@/components/ui/skeleton';

export const ActivityTimeline = () => {
  const { activities, loading } = useUserActivity();

  if (loading) {
    return (
      <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-gray-50">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Clock className="h-5 w-5 text-blue-600" />
            Actividad Reciente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-start gap-3 p-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="flex-grow">
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-3 w-48 mb-2" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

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
          {activities.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500 mb-2">Aún no tienes actividad</p>
              <p className="text-xs text-gray-400">
                Tu actividad aparecerá aquí cuando hagas reservas o interactúes con nuestros servicios
              </p>
            </div>
          ) : (
            activities.map((activity, index) => {
              const IconComponent = activity.type === 'booking' ? Calendar : 
                                  activity.type === 'review' ? MessageSquare : 
                                  Clock;
              
              return (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`${activity.color} p-2 rounded-full text-white flex-shrink-0`}>
                    <IconComponent className="h-4 w-4" />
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
              );
            })
          )}
        </div>
        
        {activities.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              {activities.length === 1 
                ? 'Mostrando la última actividad' 
                : `Mostrando las últimas ${activities.length} actividades`
              }
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
