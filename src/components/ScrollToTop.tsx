
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Desplazar la vista hacia arriba cuando cambia la ruta
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // Cambiado de 'smooth' a 'instant' para un reinicio más inmediato
    });
    
    // Redirecciones específicas para ciertos tours
    if (pathname === '/zurich' || pathname === '/tour/485042ff-9395-45ba-bae3-8f0926312733') {
      navigate('/tours/zurich', { replace: true });
    }
    
    // Actualizar conteo del carrito en el componente Header
    const event = new Event('cartUpdated');
    window.dispatchEvent(event);
  }, [pathname, navigate]);

  return null;
};

export default ScrollToTop;
