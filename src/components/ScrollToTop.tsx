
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
    
    // También puede capturar cualquier manejo especial para ciertas rutas
    const handleSpecificRoutes = () => {
      // Aquí puedes agregar lógica específica por ruta si es necesario
      console.log('Navegación a:', pathname);
    };
    
    handleSpecificRoutes();
  }, [pathname]);

  return null;
};

export default ScrollToTop;
