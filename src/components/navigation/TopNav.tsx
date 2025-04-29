
import { Link } from "react-router-dom";
import { useTranslation } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface TopNavProps {
  className?: string;
  isScrolled?: boolean;
  isHomePage?: boolean;
}

export function TopNav({ className, isScrolled = false, isHomePage = false }: TopNavProps) {
  const { t, currentLanguage } = useTranslation();
  
  // Generate appropriate paths based on current language
  const contactPath = currentLanguage === 'es' ? '/contacto' : '/en/contact';
  const faqPath = currentLanguage === 'es' ? '/faq' : '/en/faq';
  const loginPath = currentLanguage === 'es' ? '/login' : '/en/login';
  
  const textColorClass = (isScrolled || !isHomePage) ? "text-gray-600 hover:text-red-600" : "text-gray-600 hover:text-red-600";
  
  return (
    <nav
      className={cn("flex items-center space-x-6", className)}
    >
      <Link
        to={contactPath}
        className={`text-sm font-medium transition-colors ${textColorClass}`}
        title={t.common.navigation.contact}
      >
        {t.common.navigation.contact}
      </Link>
      <Link
        to={faqPath}
        className={`text-sm font-medium transition-colors ${textColorClass}`}
        title={t.common.navigation.faq}
      >
        {t.common.navigation.faq}
      </Link>
      <Link
        to={loginPath}
        className={`text-sm font-medium transition-colors ${textColorClass}`}
        title={t.common.navigation.login}
      >
        {t.common.navigation.login}
      </Link>
    </nav>
  );
}
