
import { Users, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PrivateTourBadgeProps {
  type: string;
  className?: string;
  showTooltip?: boolean;
}

const PrivateTourBadge: React.FC<PrivateTourBadgeProps> = ({ 
  type, 
  className = "",
  showTooltip = true 
}) => {
  if (type !== "privado") return null;
  
  const badge = (
    <Badge 
      className={`bg-purple-600 text-white hover:bg-purple-700 flex items-center gap-1 ${className}`}
    >
      <Shield className="h-3 w-3" />
      <span>Tour Privado</span>
    </Badge>
  );
  
  if (!showTooltip) return badge;
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          {badge}
        </TooltipTrigger>
        <TooltipContent>
          <div className="max-w-xs">
            <p className="font-medium mb-1">Tour Privado Exclusivo</p>
            <p className="text-xs text-gray-200">
              Viaja con tu grupo privado y un guía exclusivo para una experiencia personalizada.
            </p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default PrivateTourBadge;
