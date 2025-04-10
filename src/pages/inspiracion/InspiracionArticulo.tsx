
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useInspiracionData } from "@/hooks/useInspiracionData";
import InspiracionViaje from "./InspiracionViaje";
import ZurichInspiracion from "./ZurichInspiracion";
import AlpesInspiracion from "./AlpesInspiracion";
import LagosSuizosInspiracion from "./LagosSuizosInspiracion";
import TrenesPanoramicosInspiracion from "./TrenesPanoramicosInspiracion";

const InspiracionArticulo = () => {
  const { articleId } = useParams();
  
  if (!articleId) {
    return <Navigate to="/inspiracion" replace />;
  }

  switch (articleId) {
    case "zurich":
      return <ZurichInspiracion />;
    case "alpes":
      return <AlpesInspiracion />;
    case "lagos":
      return <LagosSuizosInspiracion />;
    case "trenes":
      return <TrenesPanoramicosInspiracion />;
    default:
      return <Navigate to="/inspiracion" replace />;
  }
};

export default InspiracionArticulo;
