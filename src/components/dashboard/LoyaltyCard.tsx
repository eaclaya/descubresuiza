
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Award, Gift, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LoyaltyCardProps {
  level: string;
  points: number;
  progress: number;
  nextLevel?: string;
  pointsToNextLevel?: number;
}

export function LoyaltyCard({ level, points, progress, nextLevel, pointsToNextLevel }: LoyaltyCardProps) {
  const { t } = useLanguage();
  
  // Map level to an appropriate color scheme and icon
  const getLevelDetails = (level: string) => {
    switch (level.toLowerCase()) {
      case "explorador":
        return {
          color: "from-blue-500 to-blue-700",
          textColor: "text-blue-50",
          icon: <Star className="h-8 w-8" />
        };
      case "aventurero":
        return {
          color: "from-green-500 to-green-700",
          textColor: "text-green-50",
          icon: <Gift className="h-8 w-8" />
        };
      case "viajero experto":
        return {
          color: "from-purple-500 to-purple-700",
          textColor: "text-purple-50",
          icon: <Award className="h-8 w-8" />
        };
      case "alpinista":
        return {
          color: "from-amber-500 to-amber-700",
          textColor: "text-amber-50",
          icon: <Award className="h-8 w-8" />
        };
      case "embajador suizo":
        return {
          color: "from-red-600 to-red-800",
          textColor: "text-red-50",
          icon: <Award className="h-8 w-8 fill-white" />
        };
      default:
        return {
          color: "from-gray-500 to-gray-700",
          textColor: "text-gray-50",
          icon: <Star className="h-8 w-8" />
        };
    }
  };

  const { color, textColor, icon } = getLevelDetails(level);

  return (
    <div className="relative overflow-hidden">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`bg-gradient-to-r ${color} p-4 rounded-xl shadow-md relative overflow-hidden`}
      >
        {/* Background pattern */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#FFFFFF" d="M39.9,-65.7C54.1,-60.5,69.3,-54,77.4,-42.5C85.6,-31,86.6,-15.5,83.5,-2C80.4,11.4,73.2,22.9,65,32.4C56.8,42,47.6,49.7,37.6,56.7C27.6,63.7,16.8,70,4.4,74.1C-7.9,78.2,-22,80,-34.9,76.3C-47.8,72.7,-59.6,63.6,-66.5,51.6C-73.3,39.6,-75.2,24.8,-75.6,10.9C-76.1,-3,-75.1,-16.9,-69.4,-28.1C-63.6,-39.3,-53,-47.9,-41.4,-54.2C-29.9,-60.5,-15,-64.6,-0.9,-63.1C13.2,-61.6,26.4,-54.5,39.9,-65.7Z" transform="translate(100 100)" />
          </svg>
        </div>
        
        <div className="flex justify-between items-center mb-2 relative z-10">
          <div>
            <h3 className={`font-bold text-lg ${textColor}`}>{t('dashboard.loyalty.title')}</h3>
            <p className={`${textColor} opacity-80 text-sm`}>{t('dashboard.loyalty.subtitle')}</p>
          </div>
          <div className="p-2 bg-white/20 rounded-full">
            {icon}
          </div>
        </div>
        
        <div className="bg-white/20 p-3 rounded-md mb-3 relative z-10">
          <div className="flex justify-between items-center mb-1">
            <Badge className="bg-white/90 text-gray-800">
              {level}
            </Badge>
            <span className={`${textColor} font-bold`}>{points} {t('dashboard.loyalty.points')}</span>
          </div>
          <Progress value={progress} className="h-2 bg-white/30" indicatorClassName="bg-white" />
          
          {nextLevel && pointsToNextLevel && (
            <p className={`${textColor} text-xs mt-1 opacity-90`}>
              {pointsToNextLevel} {t('dashboard.loyalty.pointsToNextLevel')} {nextLevel}
            </p>
          )}
        </div>
        
        <div className={`text-xs ${textColor} opacity-90 relative z-10`}>
          {t('dashboard.loyalty.earnPoints')}
        </div>
      </motion.div>
    </div>
  );
}
