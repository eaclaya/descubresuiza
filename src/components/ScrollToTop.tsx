
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Este componente se encarga de hacer scroll hacia arriba cuando cambia la ruta
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [pathname]);
  
  return null; // Este componente no renderiza nada visible
};

export default ScrollToTop;
