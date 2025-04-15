
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from '@/components/ui/toaster.tsx'
import { LangProvider } from './contexts/LangContext.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <LangProvider>
          <App />
          <Toaster />
        </LangProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
)
