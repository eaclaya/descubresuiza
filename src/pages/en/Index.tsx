
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function EnglishHome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Discover Switzerland | Private Tours</title>
        <meta 
          name="description" 
          content="Discover Switzerland with our private tours in English. Explore Zurich, the Swiss Alps, and more with expert local guides." 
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
              Discover Switzerland
            </h1>
            
            <p className="text-lg md:text-xl mb-8">
              We're working on our English website. It will be available soon.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/20"
                onClick={() => navigate("/")}
              >
                View Spanish Version
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => navigate("/")}
              >
                Contact Us
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
