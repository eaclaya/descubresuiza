
import React from 'react';
import { Bell, CheckCircle, Clock, Info, AlertTriangle, X } from "lucide-react";
import { format, formatDistanceToNow } from 'date-fns';
import { es, enUS } from 'date-fns/locale';
import { cn } from "@/lib/utils";
import { useTranslation } from 'react-i18next';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  created_at: string;
  link?: string;
}

interface NotificationCardProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onMarkAsRead,
  onDelete
}) => {
  const { i18n, t } = useTranslation();
  
  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case 'upcoming':
        return <Clock className="h-5 w-5 text-red-500" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };
  
  const getBorderClass = () => {
    switch (notification.type) {
      case 'success':
        return "border-l-green-500";
      case 'warning':
        return "border-l-amber-500";
      case 'upcoming':
        return "border-l-red-500";
      case 'info':
        return "border-l-blue-500";
      default:
        return "border-l-gray-300";
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const currentLocale = i18n.language === 'es' ? es : enUS;
    try {
      return formatDistanceToNow(date, { addSuffix: true, locale: currentLocale });
    } catch {
      return format(date, 'dd/MM/yyyy');
    }
  };
  
  return (
    <div
      className={cn(
        "relative border-l-4 p-4 rounded-md bg-card shadow-sm transition-all",
        getBorderClass(),
        notification.read ? "opacity-60" : "opacity-100"
      )}
    >
      <div className="flex">
        <div className="mr-4 mt-0.5">
          {getIcon()}
        </div>
        <div className="flex-1 pr-8">
          <div className="space-y-1">
            <h4 className="text-sm font-medium">{notification.title}</h4>
            <p className="text-xs">{notification.message}</p>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {formatDate(notification.created_at)}
            </span>
            {!notification.read && (
              <button
                onClick={() => onMarkAsRead(notification.id)}
                className="text-xs text-blue-600 hover:underline"
              >
                {t('notifications.markAsRead')}
              </button>
            )}
          </div>
        </div>
      </div>
      <button
        className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground hover:bg-muted"
        onClick={() => onDelete(notification.id)}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default NotificationCard;
