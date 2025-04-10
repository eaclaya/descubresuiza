
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { MapPin, Clock, Users, Star, ChevronDown } from "lucide-react";
import { Tour, TourPlans } from "../ToursPage";
import ImageWithFallback from "@/components/ImageWithFallback";

interface TourCardProps {
  tour: Tour;
  pricing?: {
    group: { regular: number; discount: number };
    private?: { regular: number; discount: number };
    photoSession?: { regular: number; discount: number };
  };
  variants?: any;
}

export const TourCard = ({ tour, pricing, variants }: TourCardProps) => {
  // Este componente ahora identifica la tercera imagen del tour como imagen principal
  // para futuros usos en cards, carrito, o historial de tours
  
  // Determinamos la imagen principal según la prioridad:
  // 1. Tercera imagen del array de imágenes (si existe)
  // 2. Segunda imagen del array (si no hay tercera)
  // 3. Primera imagen del array (si sólo hay una o dos)
  // 4. La propiedad image_url (si existe)
  // 5. Una imagen de placeholder si no hay ninguna
  const mainImage = tour.images && Array.isArray(tour.images) && tour.images.length > 2
    ? tour.images[2] // Usamos la tercera imagen como principal
    : (tour.images && Array.isArray(tour.images) && tour.images.length > 1
        ? tour.images[1] // Si no hay tercera imagen, usamos la segunda
        : (tour.images && Array.isArray(tour.images) && tour.images.length > 0 
            ? tour.images[0] // Si no hay segunda imagen, usamos la primera
            : (tour.image_url || '/placeholder.svg'))); // O el image_url o un placeholder
    
  // Actualmente el componente devuelve null según las instrucciones anteriores
  return null;
};
