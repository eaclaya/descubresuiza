
import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './index.css'

// Agregamos un registro de evento DOMContentLoaded para asegurarnos de que la aplicación se cargue correctamente
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM completamente cargado y analizado');
});

// Añadimos manejo de errores global para capturar posibles problemas
window.addEventListener('error', function(event) {
  console.error('Error global capturado:', event.error);
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>,
)
