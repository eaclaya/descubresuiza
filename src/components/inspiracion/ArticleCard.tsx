
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ArticleCardProps {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  link: string;
  className?: string;
}

const ArticleCard = ({ title, description, image, icon, link, className = "" }: ArticleCardProps) => {
  return (
    <div className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group ${className}`}>
      <Link to={link} className="block h-48 overflow-hidden img-hover-zoom">
        <img 
          src={image} 
          alt={title} 
          title={`Inspiración de viaje: ${title}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4 text-red-600">
            {icon}
          </div>
          <h3 className="text-xl font-semibold">{title}</h3>
        </div>
        <p className="text-gray-600 mb-6">{description}</p>
        <Button className="w-full bg-white text-red-600 border border-red-600 hover:bg-red-50 flex justify-between items-center">
          <Link 
            to={link} 
            className="flex justify-between items-center w-full"
            title={`Descubre más sobre ${title}`}
          >
            <span>Leer artículo</span> 
            <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ArticleCard;
