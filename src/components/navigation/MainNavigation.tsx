
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Flame, Wand2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";

type MainNavigationProps = {
  className?: string;
  textColor?: string;
  isScrolled?: boolean;
  isHomePage?: boolean;
};

export function MainNavigation({ 
  className, 
  textColor = "text-gray-900",
  isScrolled = false,
  isHomePage = false 
}: MainNavigationProps) {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  
  const langPrefix = currentLanguage.code === 'es' ? '' : `/${currentLanguage.code}`;
  
  const dynamicTextColor = isHomePage && !isScrolled ? "text-white" : textColor;
  
  const navItems = [
    { path: `${langPrefix}/`, text: t('navigation.home') },
    { 
      path: `${langPrefix}/tours`, 
      text: t('navigation.tours'),
      highlight: true
    },
    { 
      path: `${langPrefix}/tours/personalizado`, 
      text: t('navigation.customTour'),
      icon: Wand2,
      special: true 
    },
    { path: `${langPrefix}/servicios`, text: t('navigation.services') },
    { path: `${langPrefix}/experiencias`, text: t('navigation.experiences') },
    { path: `${langPrefix}/sobre-nosotros`, text: t('navigation.about') },
    { path: `${langPrefix}/contacto`, text: t('navigation.contact') }
  ];

  return (
    <nav className={cn("flex items-center gap-x-2 xl:gap-x-4", className)}>
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={cn(
            "flex items-center text-sm font-medium transition-all duration-300 px-2 py-1.5 rounded-lg",
            item.special 
              ? "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-lg hover:shadow-xl transform hover:scale-105"
              : cn(
                  "hover:text-red-600 hover:bg-white/10 backdrop-blur-sm",
                  dynamicTextColor
                ),
            "whitespace-nowrap"
          )}
        >
          {item.icon && <item.icon className="mr-1 h-4 w-4" />}
          <span className={item.special ? "font-bold" : ""}>{item.text}</span>
          {item.highlight && (
            <span className="ml-1 inline-flex items-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-medium text-red-600">
              <Flame className="h-3 w-3 mr-0.5" />
              {t('navigation.popular')}
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}
