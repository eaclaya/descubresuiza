
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Calendar, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface Stat {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

interface UserStatisticsProps {
  totalTrips: number;
  totalDestinations?: number;
  totalPeople?: number;
  upcomingTrips?: number;
}

export function UserStatistics({ 
  totalTrips, 
  totalDestinations = 1, 
  totalPeople = 0, 
  upcomingTrips = 0
}: UserStatisticsProps) {
  const { t } = useLanguage();
  
  const stats: Stat[] = [
    {
      label: t('dashboard.stats.completedTours'),
      value: totalTrips,
      icon: <Trophy className="h-5 w-5" />,
      color: "bg-amber-100 text-amber-700"
    },
    {
      label: t('dashboard.stats.visitedDestinations'),
      value: totalDestinations,
      icon: <MapPin className="h-5 w-5" />,
      color: "bg-emerald-100 text-emerald-700"
    },
    {
      label: t('dashboard.stats.peopleInTours'),
      value: totalPeople,
      icon: <Users className="h-5 w-5" />,
      color: "bg-blue-100 text-blue-700"
    },
    {
      label: t('dashboard.stats.upcomingTours'),
      value: upcomingTrips,
      icon: <Calendar className="h-5 w-5" />,
      color: "bg-purple-100 text-purple-700"
    },
  ];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{t('dashboard.stats.title')}</CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${stat.color} rounded-lg p-3 flex flex-col items-center text-center`}
            >
              <div className="p-2 bg-white rounded-full mb-1">
                {stat.icon}
              </div>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
