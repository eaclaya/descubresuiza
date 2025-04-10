
import { Train, Mountain, Camera, Sailboat } from "lucide-react";

export interface InspiracionArticle {
  id: string;
  title: string;
  shortDescription: string;
  icon: JSX.Element;
  image: string;
  path: string;
}

export const useInspiracionData = () => {
  const articles: InspiracionArticle[] = [
    {
      id: "zurich",
      title: "Descubre Zúrich",
      shortDescription: "Una mezcla perfecta de historia, cultura y modernidad en la ciudad más grande de Suiza.",
      icon: <Mountain className="w-10 h-10" />,
      image: "https://images.unsplash.com/photo-1515586838455-45dc4b37d6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      path: "/inspiracion/zurich"
    },
    {
      id: "alpes",
      title: "Maravillas Alpinas",
      shortDescription: "Explora los majestuosos Alpes suizos con sus impresionantes paisajes montañosos y glaciares.",
      icon: <Mountain className="w-10 h-10" />,
      image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      path: "/inspiracion/alpes"
    },
    {
      id: "lagos",
      title: "Lagos Suizos",
      shortDescription: "Descubre la belleza de los lagos cristalinos rodeados de paisajes naturales impresionantes.",
      icon: <Sailboat className="w-10 h-10" />,
      image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      path: "/inspiracion/lagos"
    },
    {
      id: "trenes",
      title: "Trenes Panorámicos",
      shortDescription: "Viaja en los famosos trenes panorámicos suizos a través de paisajes de ensueño.",
      icon: <Train className="w-10 h-10" />,
      image: "https://images.unsplash.com/photo-1540026285379-27158cb77f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      path: "/inspiracion/trenes"
    }
  ];

  return {
    articles
  };
};
