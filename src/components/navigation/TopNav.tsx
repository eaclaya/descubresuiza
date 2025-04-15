
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bell, MessageSquare, Settings, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/components/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

interface TopNavProps {
  notificationsCount?: number;
}

export function TopNav({ notificationsCount = 0 }: TopNavProps) {
  const { isAdmin } = useAuth();
  const { t, getLocalizedPath } = useLanguage();

  const navItems = [
    { href: "/tours", label: t('nav.tours'), icon: <Globe className="h-4 w-4 mr-1" /> },
    { href: "/blog", label: t('nav.blog'), icon: <MessageSquare className="h-4 w-4 mr-1" /> },
  ];

  if (isAdmin) {
    navItems.push({ href: "/admin/dashboard", label: t('nav.admin'), icon: <Settings className="h-4 w-4 mr-1" /> });
  }

  return (
    <nav className="flex items-center space-x-1 lg:space-x-2">
      {navItems.map((item, index) => (
        <motion.div
          key={item.href}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Link to={getLocalizedPath(item.href)}>
            <Button variant="ghost" size="sm" className="text-gray-700 hover:text-red-600 hover:bg-red-50">
              {item.icon}
              {item.label}
            </Button>
          </Link>
        </motion.div>
      ))}
      
      <motion.div
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: navItems.length * 0.1 }}
        className="relative"
      >
        <Link to={getLocalizedPath("/notificaciones")}>
          <Button variant="ghost" size="sm" className="text-gray-700 hover:text-red-600 hover:bg-red-50 relative">
            <Bell className="h-4 w-4" />
            <span className="sr-only">{t('misc.notifications')}</span>
            {notificationsCount > 0 && (
              <Badge className="absolute -top-1 -right-1 px-1 min-w-[18px] h-[18px] text-[10px] flex items-center justify-center bg-red-600">
                {notificationsCount}
              </Badge>
            )}
          </Button>
        </Link>
      </motion.div>
    </nav>
  );
}
