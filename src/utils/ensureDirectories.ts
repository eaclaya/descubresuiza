
// Este archivo es temporal para asegurar que las carpetas necesarias existan
// En un entorno de producción real, estas carpetas ya estarían creadas

import { useEffect } from 'react';

export const useEnsureDirectories = () => {
  useEffect(() => {
    console.log('Verificando directorios de traducciones...');
    // En un entorno de navegador, este código no hace nada
    // pero en un entorno de servidor o generación podría crear directorios
    // En realidad, las carpetas de locales deben existir ya en el directorio public
  }, []);
};
