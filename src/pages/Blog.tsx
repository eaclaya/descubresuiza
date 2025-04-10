
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CalendarIcon, Clock, User } from "lucide-react";

const Blog = () => {
  const [posts, setPosts] = useState([
    {
      id: "1",
      title: "10 Lugares Imprescindibles en Suiza",
      excerpt: "Descubre los destinos más espectaculares que debes visitar en tu viaje a Suiza.",
      coverImage: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
      date: "2024-04-05",
      readTime: "8 min",
      author: "María Rodríguez",
      slug: "lugares-imprescindibles-suiza"
    },
    {
      id: "2",
      title: "Gastronomía Suiza: Más Allá del Chocolate y el Queso",
      excerpt: "Un viaje culinario por los sabores tradicionales de la cocina suiza.",
      coverImage: "/lovable-uploads/e239a4bd-5a81-4c2f-9048-3b64749b5617.png",
      date: "2024-03-28",
      readTime: "6 min",
      author: "Carlos Méndez",
      slug: "gastronomia-suiza"
    },
    {
      id: "3",
      title: "Guía Práctica para Viajar por los Alpes Suizos",
      excerpt: "Todo lo que necesitas saber para preparar tu aventura por las montañas suizas.",
      coverImage: "/lovable-uploads/8f830740-6246-4170-b41b-8f3c5e6e9d45.png",
      date: "2024-03-15",
      readTime: "10 min",
      author: "Laura Gómez",
      slug: "guia-alpes-suizos"
    },
    {
      id: "4",
      title: "Transporte en Suiza: Cómo Moverte Como un Local",
      excerpt: "Consejos para aprovechar al máximo el sistema de transporte público suizo.",
      coverImage: "/lovable-uploads/1adeb2a6-5d6f-4ae2-8f5c-1877cb40268e.png",
      date: "2024-03-02",
      readTime: "7 min",
      author: "Daniel Fernández",
      slug: "transporte-suiza"
    }
  ]);

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6">
      <Helmet>
        <title>Blog | Descubre Suiza</title>
        <meta name="description" content="Lee nuestros artículos sobre viajes, cultura y experiencias en Suiza" />
      </Helmet>
      
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog de Viajes - Descubre Suiza</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Historias, consejos y experiencias para planificar tu aventura perfecta en Suiza
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link to={`/blog/${post.slug}`} key={post.id} className="transition-transform hover:scale-[1.02]">
            <Card className="h-full overflow-hidden border-2 hover:border-red-600 transition-colors">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={post.coverImage} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-bold">{post.title}</CardTitle>
                <CardDescription className="flex items-center text-sm text-gray-500 mt-2">
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  {post.date}
                  <Separator orientation="vertical" className="h-4 mx-2" />
                  <Clock className="h-4 w-4 mr-1" />
                  {post.readTime}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{post.excerpt}</p>
              </CardContent>
              <CardFooter>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2 text-gray-500" />
                  <span className="text-sm text-gray-500">{post.author}</span>
                </div>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <Button variant="outline" size="lg">
          Cargar Más Artículos
        </Button>
      </div>
    </div>
  );
};

export default Blog;
