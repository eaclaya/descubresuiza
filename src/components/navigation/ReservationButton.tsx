
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";  // Add this import

interface ReservationButtonProps {
  className?: string;
}

const ReservationButton = ({ className }: ReservationButtonProps) => {
  const navigate = useNavigate();
  
  return (
    <Button 
      className={cn("bg-red-600 hover:bg-red-700 text-white font-medium px-6", className)}
      onClick={() => navigate('/tours')}
    >
      Reservar ahora
    </Button>
  );
};

export default ReservationButton;
