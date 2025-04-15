
import * as React from "react"

// Ajustamos el breakpoint para una experiencia más balanceada
const MOBILE_BREAKPOINT = 1024 // Mantiene el breakpoint en 1024 (lg en Tailwind)

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(window.innerWidth < MOBILE_BREAKPOINT)

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    
    // Verificar en el montaje
    checkMobile()
    
    // Agregar listener para cambios de tamaño
    window.addEventListener('resize', checkMobile)
    
    // Limpiar listener
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return isMobile
}
