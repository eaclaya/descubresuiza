
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, CheckCircle, Clock, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'upcoming';
  date: string;
  read: boolean;
}

interface NotificationsCenterProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteNotification: (id: string) => void;
}

const NotificationsCenter: React.FC<NotificationsCenterProps> = ({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteNotification
}) => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [browserNotifications, setBrowserNotifications] = useState(true);
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'info':
        return <Bell className="h-5 w-5 text-blue-500" />;
      case 'warning':
        return <Bell className="h-5 w-5 text-amber-500" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'upcoming':
        return <Clock className="h-5 w-5 text-red-500" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };
  
  const getNotificationClasses = (type: string) => {
    switch (type) {
      case 'info':
        return "border-l-blue-500";
      case 'warning':
        return "border-l-amber-500";
      case 'success':
        return "border-l-green-500";
      case 'upcoming':
        return "border-l-red-500";
      default:
        return "border-l-gray-300";
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Centro de Notificaciones</CardTitle>
          <CardDescription>
            Gestiona tus alertas y notificaciones
          </CardDescription>
        </div>
        {unreadCount > 0 && (
          <Badge variant="destructive">{unreadCount} nueva{unreadCount !== 1 ? 's' : ''}</Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Notification preferences */}
        <div>
          <h3 className="text-sm font-medium mb-3">Preferencias de notificación</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-notifications">Notificaciones por email</Label>
                <p className="text-xs text-muted-foreground">
                  Recibe alertas sobre reservas y promociones por email
                </p>
              </div>
              <Switch 
                id="email-notifications"
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sms-notifications">Notificaciones SMS</Label>
                <p className="text-xs text-muted-foreground">
                  Recibe alertas urgentes por SMS
                </p>
              </div>
              <Switch 
                id="sms-notifications"
                checked={smsNotifications}
                onCheckedChange={setSmsNotifications}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="browser-notifications">Notificaciones del navegador</Label>
                <p className="text-xs text-muted-foreground">
                  Recibe notificaciones mientras navegas en el sitio web
                </p>
              </div>
              <Switch 
                id="browser-notifications"
                checked={browserNotifications}
                onCheckedChange={setBrowserNotifications}
              />
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          {/* Actions header */}
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">Notificaciones recientes</h3>
            {notifications.length > 0 && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onMarkAllAsRead}
                disabled={unreadCount === 0}
              >
                Marcar todo como leído
              </Button>
            )}
          </div>
          
          {/* Notifications list */}
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
            {notifications.length === 0 ? (
              <p className="text-center text-sm text-muted-foreground py-8">
                No tienes notificaciones
              </p>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={cn(
                    "relative border-l-4 p-4 rounded-md bg-card shadow-sm transition-all",
                    getNotificationClasses(notification.type),
                    notification.read ? "opacity-60" : "opacity-100"
                  )}
                >
                  <div className="flex">
                    <div className="mr-4 mt-0.5">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 pr-8">
                      <div className="space-y-1">
                        <h4 className="text-sm font-medium">{notification.title}</h4>
                        <p className="text-xs">{notification.message}</p>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{notification.date}</span>
                        {!notification.read && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-xs"
                            onClick={() => onMarkAsRead(notification.id)}
                          >
                            Marcar como leído
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground hover:bg-muted"
                    onClick={() => onDeleteNotification(notification.id)}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationsCenter;
