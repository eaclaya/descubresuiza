
import { Link } from "react-router-dom";
import { ChevronRight, ChevronLeft, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ExperienciasHeaderProps {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  hideBreadcrumbs?: boolean;
  className?: string;
  date?: string;
  readingTime?: string;
  category?: string;
  tags?: string[];
}

const ExperienciasHeader = ({ 
  title, 
  description, 
  image, 
  icon, 
  hideBreadcrumbs = false, 
  className,
  date,
  readingTime,
  category,
  tags = []
}: ExperienciasHeaderProps) => {
  return (
    <>
      {/* Breadcrumbs - only show if not hidden */}
      {!hideBreadcrumbs && (
        <div className="bg-gray-50 py-2">
          <div className="container mx-auto px-4">
            <nav className="flex text-sm">
              <Link to="/" className="text-gray-500 hover:text-red-600">Inicio</Link>
              <ChevronRight className="h-4 w-4 mx-1 text-gray-400 self-center" />
              <Link to="/experiencias" className="text-gray-500 hover:text-red-600">Blog</Link>
              <ChevronRight className="h-4 w-4 mx-1 text-gray-400 self-center" />
              <span className="text-gray-900 font-medium">{title}</span>
            </nav>
          </div>
        </div>
      )}
      
      {/* Hero Section */}
      <section className={`relative h-96 md:h-[500px] overflow-hidden ${className || ''}`}>
        <img 
          src={image} 
          alt={`${title} | Experiencia en Suiza`} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="container mx-auto px-4">
            {category && (
              <Badge className="mb-4 bg-white/20 text-white backdrop-blur-sm">
                {category}
              </Badge>
            )}
            <div className="flex items-center justify-center mb-4">
              <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                {icon}
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-6">
              {description}
            </p>
            
            {(date || readingTime) && (
              <div className="flex items-center justify-center text-white/80 text-sm">
                {date && (
                  <div className="flex items-center mr-4">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{date}</span>
                  </div>
                )}
                {readingTime && (
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{readingTime} de lectura</span>
                  </div>
                )}
              </div>
            )}
            
            {tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {tags.map((tag) => (
                  <Badge key={tag} className="bg-white/10 hover:bg-white/20 text-white">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Back button */}
      <div className="container mx-auto px-4 mt-6">
        <Button variant="outline" size="sm" className="flex items-center gap-1">
          <Link to="/experiencias" className="flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" /> Volver al blog
          </Link>
        </Button>
      </div>
    </>
  );
};

export default ExperienciasHeader;
