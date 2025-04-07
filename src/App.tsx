
import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import "./App.css";
import ScrollToTop from "./components/ScrollToTop";
import CookieConsent from "./components/CookieConsent";
import { Skeleton } from "@/components/ui/skeleton";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Lazy-loaded components
const Home = lazy(() => import("./pages/Home"));
const Tours = lazy(() => import("./pages/Tours"));
const TourDetail = lazy(() => import("./pages/TourDetail"));
const TourAlpesDetail = lazy(() => import("./pages/TourAlpesDetail"));
const Carrito = lazy(() => import("./pages/Carrito"));
const Servicios = lazy(() => import("./pages/Servicios"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PoliticaPrivacidad = lazy(() => import("./pages/PoliticaPrivacidad"));

// Loading Fallback Component
const PageLoader = () => (
  <div className="min-h-screen w-full flex flex-col">
    <div className="h-20 w-full bg-white shadow-sm"></div>
    <div className="flex-1 container mx-auto px-4 py-8">
      <Skeleton className="h-16 w-2/3 mb-8" />
      <Skeleton className="h-64 w-full mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
      <Skeleton className="h-32 w-full" />
    </div>
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/tours/:id" element={<TourDetail />} />
            <Route path="/tours/alpes-suizos" element={<TourAlpesDetail />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Toaster />
        <CookieConsent />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
