
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import TourBookingForm from "@/components/tours/TourBookingForm";

interface BookingFormProps {
  tourId: string;
  price?: number;
}

export const BookingForm: React.FC<BookingFormProps> = ({ tourId, price }) => {
  const [isPlanSelected, setIsPlanSelected] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{
    planId: string;
    planName: string;
    price: number;
  } | null>(null);

  // Initial plans
  const defaultPlans = [
    { planId: 'basic', planName: 'Plan Básico', price: price || 249 },
    { planId: 'premium', planName: 'Plan Premium', price: (price || 249) + 100 },
    { planId: 'vip', planName: 'Plan VIP', price: (price || 249) + 200 },
  ];

  const handleSelectPlan = (plan: typeof selectedPlan) => {
    setSelectedPlan(plan);
    setIsPlanSelected(true);

    // Dispatch event for TourBookingForm
    if (plan) {
      const event = new CustomEvent("plan-selected", {
        detail: {
          planId: plan.planId,
          planName: plan.planName,
          price: plan.price,
          tourImage: undefined
        }
      });
      document.dispatchEvent(event);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Reservar este tour</h2>
        
        <div className="space-y-4 mb-6">
          <h3 className="font-semibold text-lg">Selecciona un plan:</h3>
          <div className="grid gap-4">
            {defaultPlans.map((plan) => (
              <div
                key={plan.planId}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPlan?.planId === plan.planId
                    ? "border-red-600 bg-red-50"
                    : "border-gray-200 hover:border-red-400"
                }`}
                onClick={() => handleSelectPlan(plan)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">{plan.planName}</h4>
                    <p className="text-sm text-gray-600">
                      {plan.planId === 'basic' ? 'Tour privado básico' : 
                       plan.planId === 'premium' ? 'Tour privado con extras' : 
                       'Experiencia VIP completa'}
                    </p>
                  </div>
                  <div className="text-xl font-bold text-red-600">
                    CHF {plan.price}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <TourBookingForm 
          tourId={tourId} 
          tourTitle={`Tour ID: ${tourId}`}
        />
      </div>
    </div>
  );
};
