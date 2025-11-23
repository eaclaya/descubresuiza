import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/components/AuthContext";
import { NotificationCard } from "./NotificationCard";
import { useTranslation } from "react-i18next";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  created_at: string;
  link?: string;
}

interface NotificationsCenterProps {
  onMarkAsRead?: (id: string) => void;
  onMarkAllAsRead?: () => void;
  onDeleteNotification?: (id: string) => void;
  notifications?: Notification[];
}

const NotificationsCenter: React.FC<NotificationsCenterProps> = ({
  onMarkAsRead: externalMarkAsRead,
  onMarkAllAsRead: externalMarkAllAsRead,
  onDeleteNotification: externalDeleteNotification,
  notifications: externalNotifications
}) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [browserNotifications, setBrowserNotifications] = useState(true);

  const [notifications, setNotifications] = useState<Notification[]>(
    externalNotifications || []
  );

  const fallbackNotifications: Notification[] = useMemo(() => {
    if (externalNotifications || notifications.length > 0) return [];
    const now = new Date().toISOString();
    return [
      {
        id: 'welcome',
        title: 'Bienvenido a tu panel',
        message: 'Aquí verás las novedades de tus reservas y cotizaciones.',
        type: 'info',
        read: false,
        created_at: now,
      },
      {
        id: 'profile',
        title: 'Mantén tus datos al día',
        message: 'Si necesitas actualizar tu información, contáctanos.',
        type: 'reminder',
        read: true,
        created_at: now,
      },
    ];
  }, [externalNotifications, notifications.length]);

  const data = externalNotifications || notifications.length > 0 ? notifications : fallbackNotifications;

  const unreadCount = data.filter(n => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    if (externalMarkAsRead) {
      externalMarkAsRead(id);
      return;
    }
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    if (externalMarkAllAsRead) {
      externalMarkAllAsRead();
      return;
    }
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
  };

  const handleDeleteNotification = (id: string) => {
    if (externalDeleteNotification) {
      externalDeleteNotification(id);
      return;
    }
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  if (!user) return null;

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-xl flex items-center gap-2">
            <Bell className="h-5 w-5 text-red-600" />
            {t('notifications.title', 'Notificaciones')}
          </CardTitle>
          <CardDescription>
            {t('notifications.description', 'Novedades de tus reservas y solicitudes')}
          </CardDescription>
        </div>
        {unreadCount > 0 && (
          <Badge variant="secondary" className="bg-red-100 text-red-700">
            {unreadCount} {t('notifications.unread', 'sin leer')}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-3">
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-800">{t('notifications.preferences', 'Preferencias de notificación')}</p>
            <p className="text-xs text-gray-600">{t('notifications.preferencesDesc', 'Ajusta cómo quieres recibir las novedades')}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Label htmlFor="email-notif" className="text-sm">Email</Label>
              <Switch id="email-notif" checked={emailNotifications} onCheckedChange={setEmailNotifications} />
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="browser-notif" className="text-sm">Push</Label>
              <Switch id="browser-notif" checked={browserNotifications} onCheckedChange={setBrowserNotifications} />
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="sms-notif" className="text-sm">SMS</Label>
              <Switch id="sms-notif" checked={smsNotifications} onCheckedChange={setSmsNotifications} />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {data.length === 0 ? (
            <div className="text-center py-6 text-gray-500">
              {t('notifications.empty', 'No tienes notificaciones aún')}
            </div>
          ) : (
            data.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onMarkAsRead={handleMarkAsRead}
                onDelete={handleDeleteNotification}
              />
            ))
          )}
        </div>

        {data.length > 0 && (
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" onClick={handleMarkAllAsRead} className="text-sm text-gray-600">
              {t('notifications.markAllRead', 'Marcar todo como leído')}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default NotificationsCenter;
