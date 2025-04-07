
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Desplazar la vista hacia arriba cuando cambia la ruta
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth' // Animación suave para mejor experiencia
    });
    
    // Manejo especial para ciertas rutas
    const handleSpecificRoutes = () => {
      // Registrar la navegación por propósitos de seguimiento
      console.log('Navegación a:', pathname);
      
      // Redireccionamiento para el tour de Zurich
      if (pathname === '/tour/485042ff-9395-45ba-bae3-8f0926312733' || 
          pathname === '/tour/zurich') {
        window.location.href = '/zurich';
      }
    };
    
    handleSpecificRoutes();
  }, [pathname]);

  return null;
};

export default ScrollToTop;
