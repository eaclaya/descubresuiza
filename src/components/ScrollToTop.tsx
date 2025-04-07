
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Si hay un hash en la URL (enlace de anclaje), no hacemos nada
    if (hash) return;
    
    // Desplazar la vista hacia arriba cuando cambia la ruta
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth' // Animación suave para mejor experiencia
    });
    
    // También puede capturar cualquier manejo especial para ciertas rutas
    const handleSpecificRoutes = () => {
      // Registrar la navegación por propósitos de seguimiento
      console.log('Navegación a:', pathname);
    };
    
    handleSpecificRoutes();
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
