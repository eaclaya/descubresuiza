
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarCheck, ArrowRight } from "lucide-react";

interface InspiracionCTAProps {
  destination?: string;
  className?: string;
}

const InspiracionCTA = ({ destination, className = "" }: InspiracionCTAProps) => {
  const title = destination ? `${destination}` : "Suiza";
  
  return (
    <div className={`fixed bottom-6 z-50 left-1/2 transform -translate-x-1/2 w-full max-w-md px-4 sm:px-0 ${className}`}>
      <div className="bg-red-600 rounded-xl shadow-lg py-4 px-6 flex items-center justify-between text-white animate-fade-in">
        <div>
          <p className="font-medium">¿Te gustaría descubrir {title}?</p>
          <p className="text-sm text-white/80">Diseña tu viaje a medida con nosotros</p>
        </div>
        <Button className="bg-white text-red-600 hover:bg-red-50 whitespace-nowrap">
          <Link 
            to="/tours/personalizado" 
            className="flex items-center gap-2"
            title="Planifica tu aventura personalizada"
          >
            Reservar <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default InspiracionCTA;
