
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Index from "@/pages/Index";
import Tours from "@/pages/tours/ToursPage";
import { TranslationProvider } from "@/contexts/TranslationContext";
import { getLanguageFromUrl } from "@/services/languageService";

// Import language-specific pages
import TourZurichDetail from "@/pages/tours/zurich/ZurichTourPage";
import TourAlpesDetail from "@/pages/tours/alpes/AlpesTourPage";
import TourAppenzellDetail from "@/pages/tours/appenzell/AppenzellTourPage";
import TourPackDetail from "@/pages/tours/pack/PackTourPage";
import TourPersonalizadoDetail from "@/pages/tours/personalizado/PersonalizadoTourPage";
import Contacto from "@/pages/Contacto";
import SobreNosotros from "@/pages/SobreNosotros";
import FAQ from "@/pages/FAQ";
import Servicios from "@/pages/Servicios";
import Experiencias from "@/pages/Experiencias";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import PaymentSuccess from "@/pages/PaymentSuccess";
import PaymentCanceled from "@/pages/PaymentCanceled";

// Import English versions of pages
import ContactEN from "@/pages/en/Contact";
import AboutUsEN from "@/pages/en/AboutUs";
import ServicesEN from "@/pages/en/Services";
import ExperiencesEN from "@/pages/en/Experiences";
import FAQEN from "@/pages/en/FAQ";

function App() {
  const location = useLocation();
  const currentLang = getLanguageFromUrl(location.pathname);

  return (
    <TranslationProvider>
      <Routes>
        {/* Spanish Routes (Default) */}
        <Route path="/" element={<Index />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/tours/zurich" element={<TourZurichDetail />} />
        <Route path="/tours/alpes" element={<TourAlpesDetail />} />
        <Route path="/tours/appenzell" element={<TourAppenzellDetail />} />
        <Route path="/tours/pack" element={<TourPackDetail />} />
        <Route path="/tours/personalizado" element={<TourPersonalizadoDetail />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/experiencias" element={<Experiencias />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-canceled" element={<PaymentCanceled />} />
        
        {/* English Routes */}
        <Route path="/en" element={<Index />} />
        <Route path="/en/tours" element={<Tours />} />
        <Route path="/en/tours/zurich" element={<TourZurichDetail />} />
        <Route path="/en/tours/alpes" element={<TourAlpesDetail />} />
        <Route path="/en/tours/appenzell" element={<TourAppenzellDetail />} />
        <Route path="/en/tours/pack" element={<TourPackDetail />} />
        <Route path="/en/tours/personalizado" element={<TourPersonalizadoDetail />} />
        <Route path="/en/contact" element={<ContactEN />} />
        <Route path="/en/about-us" element={<AboutUsEN />} />
        <Route path="/en/faq" element={<FAQEN />} />
        <Route path="/en/services" element={<ServicesEN />} />
        <Route path="/en/experiences" element={<ExperiencesEN />} />
        <Route path="/en/login" element={<Login />} />
        <Route path="/en/register" element={<Register />} />
        <Route path="/en/payment-success" element={<PaymentSuccess />} />
        <Route path="/en/payment-canceled" element={<PaymentCanceled />} />
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </TranslationProvider>
  );
}

export default App;
