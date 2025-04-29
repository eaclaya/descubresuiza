import { createBrowserRouter, Navigate } from "react-router-dom";
import Index from "@/pages/Index";
import Index_Updated from "@/pages/Index_Updated";
import NotFound from "@/pages/NotFound";
import FAQ from "@/pages/FAQ";
import Contacto from "@/pages/Contacto";
import Contact from "@/pages/en/Contact";
import NuestroEquipo from "@/pages/NuestroEquipo";
import OurTeam from "@/pages/en/OurTeam";
import Flota from "@/pages/Flota";
import Fleet from "@/pages/en/Fleet";
import Login from "@/pages/Login";
import LoginEn from "@/pages/en/Login";
import MisReservas from "@/pages/MisReservas";
import MyBookings from "@/pages/en/MyBookings";
import PaymentCanceled from "@/pages/PaymentCanceled";
import PaymentCanceledEn from "@/pages/en/PaymentCanceled";
import TourZurichDetail from "@/pages/tours/zurich/ZurichTourPage";
import TourZurichDetailEn from "@/pages/en/tours/zurich/ZurichTourPage";
import TourAlpesDetail from "@/pages/tours/alpes/AlpesTourPage";
import TourAlpsDetailEn from "@/pages/en/tours/swiss-alps/SwissAlpsTourPage";
import TourAppenzellDetail from "@/pages/tours/appenzell/AppenzellTourPage";
import TourAppenzellDetailEn from "@/pages/en/tours/appenzell/AppenzellTourPage";
import EnglishNotFound from "@/pages/en/NotFound";
import EnglishFAQ from "@/pages/en/FAQ";
import EnglishIndex from "@/pages/en/Index";

// This router definition is now used for reference only since we're using BrowserRouter directly in main.tsx
export const routes = [
  // Spanish routes (default)
  {
    path: "/",
    element: <Index />,
  },
  {
    path: "/updated",
    element: <Index_Updated />,
  },
  {
    path: "/faq",
    element: <FAQ />,
  },
  {
    path: "/contacto",
    element: <Contacto />,
  },
  {
    path: "/nuestro-equipo",
    element: <NuestroEquipo />,
  },
  {
    path: "/flota",
    element: <Flota />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/mis-reservas",
    element: <MisReservas />,
  },
  {
    path: "/pago-cancelado",
    element: <PaymentCanceled />,
  },
  {
    path: "/tours/zurich",
    element: <TourZurichDetail />,
  },
  {
    path: "/tours/alpes",
    element: <TourAlpesDetail />,
  },
  {
    path: "/tours/appenzell",
    element: <TourAppenzellDetail />,
  },

  // English routes with /en/ prefix
  {
    path: "/en",
    element: <EnglishIndex />,
  },
  {
    path: "/en/faq",
    element: <EnglishFAQ />,
  },
  {
    path: "/en/contact",
    element: <Contact />,
  },
  {
    path: "/en/our-team",
    element: <OurTeam />,
  },
  {
    path: "/en/fleet",
    element: <Fleet />,
  },
  {
    path: "/en/login",
    element: <LoginEn />,
  },
  {
    path: "/en/my-bookings",
    element: <MyBookings />,
  },
  {
    path: "/en/payment-canceled",
    element: <PaymentCanceledEn />,
  },
  {
    path: "/en/tours/zurich",
    element: <TourZurichDetailEn />,
  },
  {
    path: "/en/tours/swiss-alps",
    element: <TourAlpsDetailEn />,
  },
  {
    path: "/en/tours/appenzell",
    element: <TourAppenzellDetailEn />,
  },

  // Redirects from Spanish routes to English when using /en/ prefix
  {
    path: "/en/tours/alpes",
    element: <Navigate to="/en/tours/swiss-alps" replace />,
  },
  {
    path: "/en/contacto",
    element: <Navigate to="/en/contact" replace />,
  },
  {
    path: "/en/nuestro-equipo",
    element: <Navigate to="/en/our-team" replace />,
  },
  {
    path: "/en/flota",
    element: <Navigate to="/en/fleet" replace />,
  },
  {
    path: "/en/mis-reservas",
    element: <Navigate to="/en/my-bookings" replace />,
  },
  {
    path: "/en/pago-cancelado",
    element: <Navigate to="/en/payment-canceled" replace />,
  },

  // 404 route for each language
  {
    path: "/404",
    element: <NotFound />,
  },
  {
    path: "/en/404",
    element: <EnglishNotFound />,
  },
  {
    path: "*",
    element: <NotFound />,
  }
];
