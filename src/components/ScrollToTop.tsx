
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Este componente se encarga de hacer scroll hacia arriba cuando cambia la ruta
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    // Si no hay hash (ancla) en la URL, hacemos scroll arriba
    if (!hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant" // Cambiado de "smooth" a "instant" para mejor experiencia
      });
    }
    // Si hay hash, dejamos que el navegador maneje el scroll al elemento
  }, [pathname, hash]);
  
  return null; // Este componente no renderiza nada visible
};

export default ScrollToTop;
