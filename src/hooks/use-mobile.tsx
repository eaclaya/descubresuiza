
import * as React from "react"

// Ajustamos el breakpoint para una experiencia más balanceada
const MOBILE_BREAKPOINT = 1024 // Mantiene el breakpoint en 1024 (lg en Tailwind)

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false)

  React.useEffect(() => {
    // Función para comprobar si estamos en un dispositivo móvil
    const checkMobile = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    
    // Verificar inmediatamente en el montaje
    checkMobile()
    
    // Agregar listener para cambios de tamaño de ventana
    window.addEventListener('resize', checkMobile)
    
    // Limpiar listener al desmontar
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return isMobile
}
