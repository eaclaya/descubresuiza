
import { TourItineraryProps } from "./types";
import { Card, CardContent } from "@/components/ui/card";
import { Clock } from "lucide-react";

const TourItinerary = ({ items }: TourItineraryProps) => {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <Card key={index} className="border-l-4 border-l-red-600">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-2">
              <h3 className="text-lg font-bold">{item.title}</h3>
              <div className="flex items-center text-gray-500 mt-1 md:mt-0">
                <Clock className="h-4 w-4 mr-1" />
                <span className="text-sm">{item.duration}</span>
              </div>
            </div>
            <p className="text-gray-700">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default TourItinerary;
