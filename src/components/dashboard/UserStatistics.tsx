
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarClock, MapPin, Plane, Award, Users } from "lucide-react";
import { motion } from "framer-motion";

interface UserStatisticsProps {
  totalTrips: number;
  loyaltyPoints: number;
  level: string;
  registrationDateFormatted: string;
  visitedDestinations?: number;
  upcomingReservations?: number;
  preferredTour?: string;
}

export function UserStatistics({
  totalTrips,
  loyaltyPoints,
  level,
  registrationDateFormatted,
  visitedDestinations = 1,
  upcomingReservations = 0,
  preferredTour = "Zúrich",
}: UserStatisticsProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Mis Estadísticas</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="py-2 pl-0 flex items-center">
                  <Plane className="h-4 w-4 mr-2 text-red-600" />
                  Total de viajes
                </TableCell>
                <TableCell className="py-2 text-right font-semibold">{totalTrips}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="py-2 pl-0 flex items-center">
                  <Award className="h-4 w-4 mr-2 text-red-600" />
                  Puntos acumulados
                </TableCell>
                <TableCell className="py-2 text-right font-semibold">{loyaltyPoints}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="py-2 pl-0 flex items-center">
                  <Users className="h-4 w-4 mr-2 text-red-600" />
                  Nivel
                </TableCell>
                <TableCell className="py-2 text-right font-semibold text-red-600">{level}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="py-2 pl-0 flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-red-600" />
                  Destinos visitados
                </TableCell>
                <TableCell className="py-2 text-right font-semibold">{visitedDestinations}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="py-2 pl-0 flex items-center">
                  <CalendarClock className="h-4 w-4 mr-2 text-red-600" />
                  Miembro desde
                </TableCell>
                <TableCell className="py-2 text-right text-sm">{registrationDateFormatted}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          
          <Button 
            variant="link" 
            className="w-full mt-2 text-sm" 
            onClick={() => navigate("/lealtad")}
          >
            Ver programa de lealtad
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
