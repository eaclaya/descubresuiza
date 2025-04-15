
import { useNavigate } from "react-router-dom";
import { Calendar, MapPin, Clock, User, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Reservation } from "@/hooks/use-reservations";

interface HistoryListProps {
  completedReservations: Reservation[];
  loading: boolean;
}

export function HistoryList({ completedReservations, loading }: HistoryListProps) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2].map(i => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4">
                <Skeleton className="h-24 w-24 rounded" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (completedReservations.length === 0) {
    return (
      <Card className="text-center py-12">
        <CardContent className="flex flex-col items-center">
          <AlertCircle className="h-16 w-16 text-gray-400 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">No tienes viajes completados</h2>
          <p className="text-gray-500 mb-6">Aquí aparecerán tus experiencias una vez que hayas realizado tu primer tour.</p>
          <Button 
            className="bg-red-600 hover:bg-red-700 text-white"
            onClick={() => navigate("/tours")}
          >
            Ver Tours Disponibles
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {completedReservations.map((reservation) => (
        <Card key={reservation.id}>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>{reservation.title}</CardTitle>
                <CardDescription>Reserva #{reservation.id.substring(0, 8)}</CardDescription>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Completada
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-4">
              <img 
                src={reservation.image} 
                alt={reservation.title}
                className="h-24 w-24 object-cover rounded"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/placeholder.svg";
                }}
              />
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="mr-2 h-4 w-4" />
                  <span>{new Date(reservation.date).toLocaleDateString('es-ES', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin className="mr-2 h-4 w-4" />
                  <span>{reservation.location}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="mr-2 h-4 w-4" />
                  <span>{reservation.time}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <User className="mr-2 h-4 w-4" />
                  <span>{reservation.people} {reservation.people === 1 ? 'persona' : 'personas'}</span>
                </div>
              </div>
            </div>
            
            <Separator className="my-4" />
            
            <div className="flex justify-between items-center">
              <span className="font-medium">Total pagado:</span>
              <span className="text-lg font-bold">CHF {reservation.price.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigate(`/review/${reservation.tour_id}`)}
            >
              Dejar Reseña
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
