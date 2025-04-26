
import React, { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import TourBookingForm from "@/components/tours/TourBookingForm";

export interface BookingFormProps {
  tourId?: string;
  price?: number;
}

export const BookingForm: React.FC<BookingFormProps> = ({ tourId, price }) => {
  const [selectedPlan, setSelectedPlan] = useState<{ planId: string; planName: string; price: number } | null>(null);
  
  // Plans array - in a real app, these would come from a database or API
  const plans = [
    {
      planId: "basic",
      planName: "Tour Básico",
      price: price || 200,
      description: "Tour guiado de 4 horas visitando los principales atractivos"
    },
    {
      planId: "premium",
      planName: "Tour Premium",
      price: (price || 200) * 1.5,
      description: "Tour guiado de 6 horas con transporte privado y entradas incluidas"
    },
    {
      planId: "vip",
      planName: "Tour VIP",
      price: (price || 200) * 2,
      description: "Tour exclusivo de día completo con experiencias gastronómicas incluidas"
    }
  ];
  
  const handleSelectPlan = (plan: { planId: string; planName: string; price: number }) => {
    setSelectedPlan(plan);
    
    // Dispatch custom event to notify other components about plan selection
    const planSelectedEvent = new CustomEvent('plan-selected', { 
      detail: {
        planId: plan.planId,
        planName: plan.planName,
        price: plan.price,
        tourImage: null // Add tour image here if available
      }
    });
    document.dispatchEvent(planSelectedEvent);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  useEffect(() => {
    // If there is only one plan, select it by default
    if (plans.length === 1) {
      handleSelectPlan(plans[0]);
    }
  }, []);
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border">
      <h2 className="text-2xl font-bold mb-6 text-center">Reserva Tu Tour</h2>
      
      {/* Plans selection */}
      <div className="space-y-4 mb-6">
        <h3 className="font-medium text-lg">Selecciona el Plan</h3>
        
        {plans.map((plan) => (
          <div 
            key={plan.planId}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              selectedPlan?.planId === plan.planId 
                ? 'border-red-500 bg-red-50' 
                : 'border-gray-200 hover:border-red-300'
            }`}
            onClick={() => handleSelectPlan(plan)}
          >
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium">{plan.planName}</h4>
                <p className="text-sm text-gray-600">{plan.description}</p>
              </div>
              <div className="text-lg font-bold">
                CHF {plan.price}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Booking Form */}
      <TourBookingForm 
        tourId={tourId || "default"} 
        tourTitle="Tour" 
      />
    </div>
  );
};
