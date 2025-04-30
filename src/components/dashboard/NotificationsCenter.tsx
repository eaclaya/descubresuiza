
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, X, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthContext";
import { NotificationCard } from "./NotificationCard";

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
          description: "No se pudieron cargar las notificaciones.",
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
            title: "Nueva notificación",
            description: (payload.new as Notification).title,
          });
        })
        .subscribe();
        
      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user, toast, externalNotifications, browserNotifications]);
  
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
        title: "Notificación marcada como leída",
        duration: 2000
      });
    } catch (error) {
      console.error('Error al marcar notificación como leída:', error);
      
      // Revert optimistic update on error
      setNotifications(prev => [...prev]);
      
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo actualizar la notificación.",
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
        title: "Todas las notificaciones marcadas como leídas",
        duration: 2000
      });
    } catch (error) {
      console.error('Error al marcar todas las notificaciones como leídas:', error);
      
      // Revert optimistic update on error
      setNotifications(prev => [...prev]);
      
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudieron actualizar las notificaciones.",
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
        title: "Notificación eliminada",
        duration: 2000
      });
    } catch (error) {
      console.error('Error al eliminar notificación:', error);
      
      // Revert optimistic update on error
      setNotifications(prev => [...prev]);
      
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo eliminar la notificación.",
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
        title: "Preferencias guardadas",
        description: "Tus preferencias de notificación han sido actualizadas.",
      });
    } catch (error) {
      console.error('Error al guardar preferencias:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudieron guardar las preferencias de notificación.",
      });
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
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={saveNotificationPreferences}
              className="mt-2"
            >
              Guardar preferencias
            </Button>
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
                onClick={handleMarkAllAsRead}
                disabled={unreadCount === 0}
              >
                Marcar todo como leído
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
                    No tienes notificaciones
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
