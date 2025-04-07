
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    // Para evitar múltiples desplazamientos
    if (isScrolling) return;
    
    setIsScrolling(true);
    
    // Desplazar la vista hacia arriba cuando cambia la ruta
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth' // Animación suave para mejor experiencia
    });
    
    // Redirecciones específicas para ciertos tours
    if (pathname === '/tour/485042ff-9395-45ba-bae3-8f0926312733') {
      window.location.href = '/zurich';
    }
    
    // Reestablecer el estado después de un tiempo prudente
    const timer = setTimeout(() => {
      setIsScrolling(false);
    }, 1000);
    
    // Limpiar el timer si el componente se desmonta
    return () => clearTimeout(timer);
    
  }, [pathname, isScrolling]);

  return null;
};

export default ScrollToTop;
