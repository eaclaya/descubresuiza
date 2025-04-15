
import { useLanguage } from "@/context/LanguageContext";

// Este hook sirve para regresar contenido diferente dependiendo del idioma actual
export function useTranslatedContent<T>(contentMap: Record<string, T>): T {
  const { currentLanguage } = useLanguage();
  
  // Si existe el contenido para el idioma actual, lo devuelve
  if (contentMap[currentLanguage.code]) {
    return contentMap[currentLanguage.code];
  }
  
  // Si no existe, devuelve el contenido en español (idioma por defecto)
  return contentMap.es;
}

export default useTranslatedContent;
