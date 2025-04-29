
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

export default function PlaceholderEnglish() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Obtener la ruta en español correspondiente
  const getSpanishPath = () => {
    // Quitamos el prefijo '/en' para obtener la ruta española equivalente
    return location.pathname.replace(/^\/en/, '');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Coming Soon | Discover Switzerland</title>
        <meta 
          name="description" 
          content="This page is coming soon. Discover Switzerland with our personalized tours." 
        />
      </Helmet>
      
      <div 
        className="h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(/lovable-uploads/b78ed0b9-6570-4415-bd64-8395c90333b9.png)` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        
        <motion.div 
          className="container mx-auto px-4 relative z-10 text-center text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-black/30 backdrop-blur-sm p-8 rounded-lg max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Coming Soon
            </h1>
            
            <p className="text-lg md:text-xl mb-8">
              We're working on translating this page. It will be available in English soon.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/20"
                onClick={() => navigate(getSpanishPath())}
              >
                View Spanish Version
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => navigate("/en")}
              >
                Return to Home
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
