
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { User } from "lucide-react";
import { motion } from "framer-motion";

interface LoyaltyCardProps {
  loyaltyPoints: number;
  level: string;
  nextLevelPoints?: number;
  nextLevel?: string;
}

export function LoyaltyCard({ loyaltyPoints, level, nextLevelPoints = 1000, nextLevel = "Aventurero" }: LoyaltyCardProps) {
  const progressPercentage = Math.min((loyaltyPoints / nextLevelPoints) * 100, 100);
  const remainingPoints = nextLevelPoints - loyaltyPoints > 0 ? nextLevelPoints - loyaltyPoints : 0;
  
  const getBadgeColor = (level: string) => {
    switch (level) {
      case "Explorador": return "bg-green-50 border-green-200 text-green-800";
      case "Aventurero": return "bg-blue-50 border-blue-200 text-blue-800";
      case "Viajero Experto": return "bg-purple-50 border-purple-200 text-purple-800";
      case "Alpinista": return "bg-amber-50 border-amber-200 text-amber-800";
      case "Embajador Suizo": return "bg-red-50 border-red-200 text-red-800";
      default: return "bg-gray-50 border-gray-200 text-gray-800";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex justify-between items-center">
            <span>Programa de Lealtad</span>
            <span className={`text-xs px-2 py-1 rounded-full border ${getBadgeColor(level)}`}>
              {level}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Puntos acumulados</span>
                <span className="font-semibold text-red-600">{loyaltyPoints}</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
            
            {remainingPoints > 0 && (
              <div className="p-3 bg-red-50 rounded-lg text-center text-sm">
                <p className="text-gray-700">
                  Te faltan <span className="font-semibold text-red-600">{remainingPoints} puntos</span> para alcanzar el nivel <span className="font-semibold">{nextLevel}</span>
                </p>
              </div>
            )}
            
            <div className="grid grid-cols-5 gap-2 pt-2">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${loyaltyPoints >= 0 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <span className="text-[10px] mt-1 text-center">Explorador</span>
              </div>
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${loyaltyPoints >= 500 ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                <span className="text-[10px] mt-1 text-center">Aventurero</span>
              </div>
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${loyaltyPoints >= 1000 ? 'bg-purple-500' : 'bg-gray-300'}`}></div>
                <span className="text-[10px] mt-1 text-center">Experto</span>
              </div>
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${loyaltyPoints >= 2000 ? 'bg-amber-500' : 'bg-gray-300'}`}></div>
                <span className="text-[10px] mt-1 text-center">Alpinista</span>
              </div>
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${loyaltyPoints >= 5000 ? 'bg-red-500' : 'bg-gray-300'}`}></div>
                <span className="text-[10px] mt-1 text-center">Embajador</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
