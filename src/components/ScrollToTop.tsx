
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Este componente se encarga de hacer scroll hacia arriba cuando cambia la ruta
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    // Verificamos si la navegación es una nueva página (cambio de pathname)
    // y scrolleamos automáticamente hacia arriba
    if (!hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant" // Usamos "instant" en lugar de "smooth" para una mejor experiencia
      });
    } else {
      // Si hay hash (ancla), permitimos un pequeño retraso para el renderizado y luego hacemos scroll al elemento
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
    
    // Añadimos logs para depurar problemas de navegación
    console.log("Navegación a:", pathname, hash ? `con ancla: ${hash}` : "sin ancla");
    
  }, [pathname, hash]);
  
  return null; // Este componente no renderiza nada visible
};

export default ScrollToTop;
