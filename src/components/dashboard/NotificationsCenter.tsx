
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, X, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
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
  // Esta prop es opcional para mantener compatibilidad con ambos modos de uso
  notifications?: Notification[];
}

const NotificationsCenter: React.FC<NotificationsCenterProps> = ({
  onMarkAsRead: externalMarkAsRead,
  onMarkAllAsRead: externalMarkAllAsRead,
  onDeleteNotification: externalDeleteNotification,
  notifications: externalNotifications
}) => {
  const { t } = useTranslation();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [browserNotifications, setBrowserNotifications] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();
  
  useEffect(() => {
    // Si se proporcionan notificaciones externas, úsalas
    if (externalNotifications) {
      setNotifications(externalNotifications);
      setLoading(false);
      return;
    }
    
    // De lo contrario, carga notificaciones de Supabase
    const fetchNotifications = async () => {
      if (!user) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('notifications')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(100);
          
        if (error) {
          throw error;
        }
        
        if (data) {
          setNotifications(data as Notification[]);
        }
      } catch (error) {
        console.error('Error al cargar notificaciones:', error);
        toast({
          variant: "destructive",
          title: "Error",
          description: t('notifications.errorUpdatingPreferencesDesc'),
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchNotifications();
    
    // Configurar suscripción a cambios en tiempo real
    if (!externalNotifications && user) {
      const channel = supabase
        .channel('notifications-changes')
        .on('postgres_changes', { 
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user?.id}`
        }, (payload) => {
          setNotifications(prev => [payload.new as Notification, ...prev]);
          
          // Mostrar notificación del navegador si está habilitado
          if (browserNotifications && 'Notification' in window && Notification.permission === 'granted') {
            const notif = new Notification('Descubre Suiza', {
              body: (payload.new as Notification).title,
              icon: '/lovable-uploads/49602c0e-ff64-4619-972a-b95864e1ae19.png'
            });
            
            // Cerrar automáticamente después de 5 segundos
            setTimeout(() => notif.close(), 5000);
          }
          
          toast({
            title: t('notifications.recent'),
            description: (payload.new as Notification).title,
          });
        })
        .subscribe();
        
      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user, toast, externalNotifications, browserNotifications, t]);
  
  useEffect(() => {
    // Solicitar permiso para notificaciones del navegador
    if (browserNotifications && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, [browserNotifications]);
  
  // Cargar preferencias de notificaciones del usuario
  useEffect(() => {
    if (user?.user_metadata) {
      setEmailNotifications(user.user_metadata.email_notifications !== false);
      setSmsNotifications(user.user_metadata.sms_notifications === true);
      setBrowserNotifications(user.user_metadata.browser_notifications !== false);
    }
  }, [user]);
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  const handleMarkAsRead = async (id: string) => {
    if (externalMarkAsRead) {
      externalMarkAsRead(id);
      return;
    }
    
    try {
      // Optimistic UI update
      setNotifications(notifications.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      ));
      
      // Update in database
      const { error } = await supabase
        .from('notifications')
        .update({ read: true })
        .eq('id', id);
        
      if (error) throw error;
      
      toast({
        title: t('notifications.markAsRead'),
        duration: 2000
      });
    } catch (error) {
      console.error('Error al marcar notificación como leída:', error);
      
      // Revert optimistic update on error
      setNotifications(prev => [...prev]);
      
      toast({
        variant: "destructive",
        title: "Error",
        description: t('notifications.errorUpdatingPreferencesDesc'),
      });
    }
  };
  
  const handleMarkAllAsRead = async () => {
    if (externalMarkAllAsRead) {
      externalMarkAllAsRead();
      return;
    }
    
    try {
      // Optimistic UI update
      setNotifications(notifications.map(notification => ({
        ...notification,
        read: true
      })));
      
      // Update in database
      const unreadIds = notifications.filter(n => !n.read).map(n => n.id);
      if (unreadIds.length === 0) return;
      
      const { error } = await supabase
        .from('notifications')
        .update({ read: true })
        .in('id', unreadIds);
        
      if (error) throw error;
      
      toast({
        title: t('notifications.markAllAsRead'),
        duration: 2000
      });
    } catch (error) {
      console.error('Error al marcar todas las notificaciones como leídas:', error);
      
      // Revert optimistic update on error
      setNotifications(prev => [...prev]);
      
      toast({
        variant: "destructive",
        title: "Error",
        description: t('notifications.errorUpdatingPreferencesDesc'),
      });
    }
  };
  
  const handleDeleteNotification = async (id: string) => {
    if (externalDeleteNotification) {
      externalDeleteNotification(id);
      return;
    }
    
    try {
      // Optimistic UI update
      setNotifications(notifications.filter(notification => notification.id !== id));
      
      // Delete from database
      const { error } = await supabase
        .from('notifications')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      toast({
        title: t('notifications.markAsRead'),
        duration: 2000
      });
    } catch (error) {
      console.error('Error al eliminar notificación:', error);
      
      // Revert optimistic update on error
      setNotifications(prev => [...prev]);
      
      toast({
        variant: "destructive",
        title: "Error",
        description: t('notifications.errorUpdatingPreferencesDesc'),
      });
    }
  };
  
  const saveNotificationPreferences = async () => {
    try {
      if (!user) return;
      
      await supabase.auth.updateUser({
        data: {
          email_notifications: emailNotifications,
          sms_notifications: smsNotifications,
          browser_notifications: browserNotifications,
        }
      });
      
      toast({
        title: t('notifications.preferencesUpdated'),
        description: t('notifications.preferencesUpdatedDesc'),
      });
    } catch (error) {
      console.error('Error al guardar preferencias:', error);
      toast({
        variant: "destructive",
        title: t('notifications.errorUpdatingPreferences'),
        description: t('notifications.errorUpdatingPreferencesDesc'),
      });
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{t('notifications.center')}</CardTitle>
          <CardDescription>
            {t('notifications.manage')}
          </CardDescription>
        </div>
        {unreadCount > 0 && (
          <Badge variant="destructive">{unreadCount} {t('notifications.new')}{unreadCount !== 1 ? 's' : ''}</Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Notification preferences */}
        <div>
          <h3 className="text-sm font-medium mb-3">{t('notifications.preferences')}</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-notifications">{t('notifications.emailNotifications')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('notifications.emailNotificationsDesc')}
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
                <Label htmlFor="sms-notifications">{t('notifications.smsNotifications')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('notifications.smsNotificationsDesc')}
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
                <Label htmlFor="browser-notifications">{t('notifications.browserNotifications')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('notifications.browserNotificationsDesc')}
                </p>
              </div>
              <Switch 
                id="browser-notifications"
                checked={browserNotifications}
                onCheckedChange={setBrowserNotifications}
              />
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={saveNotificationPreferences}
              className="mt-2"
            >
              {t('notifications.savePreferences')}
            </Button>
          </div>
        </div>
        
        <div className="space-y-2">
          {/* Actions header */}
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">{t('notifications.recent')}</h3>
            {notifications.length > 0 && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleMarkAllAsRead}
                disabled={unreadCount === 0}
              >
                {t('notifications.markAllAsRead')}
              </Button>
            )}
          </div>
          
          {/* Notifications list */}
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-red-600" />
            </div>
          ) : (
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {notifications.length === 0 ? (
                <div className="text-center py-12 border rounded-md bg-gray-50">
                  <Bell className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">
                    {t('notifications.noNotifications')}
                  </p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                    onMarkAsRead={handleMarkAsRead}
                    onDelete={handleDeleteNotification}
                  />
                ))
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationsCenter;
