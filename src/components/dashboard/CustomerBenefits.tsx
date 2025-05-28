
import React from "react";
import { useCustomerBenefits } from "@/hooks/use-customer-benefits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gift, Star, Clock, Award } from "lucide-react";

export default function CustomerBenefits() {
  const { benefits, isLoading } = useCustomerBenefits();

  const getBenefitIcon = (type: string) => {
    switch (type) {
      case "loyalty_points": return <Star className="w-5 h-5 text-yellow-500" />;
      case "discount": return <Gift className="w-5 h-5 text-green-500" />;
      case "priority_support": return <Award className="w-5 h-5 text-blue-500" />;
      default: return <Gift className="w-5 h-5 text-purple-500" />;
    }
  };

  const getBenefitColor = (type: string) => {
    switch (type) {
      case "loyalty_points": return "bg-yellow-100 text-yellow-700";
      case "discount": return "bg-green-100 text-green-700";
      case "priority_support": return "bg-blue-100 text-blue-700";
      default: return "bg-purple-100 text-purple-700";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-yellow-600"></div>
      </div>
    );
  }

  if (!benefits || benefits.length === 0) {
    return (
      <div className="text-center py-12">
        <Gift className="mx-auto h-16 w-16 text-yellow-300 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No hay beneficios activos</h3>
        <p className="text-gray-500">Los beneficios especiales aparecerán aquí cuando estén disponibles</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <Gift className="h-6 w-6 text-yellow-600" />
        <h2 className="text-2xl font-bold text-gray-900">Mis Beneficios</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {benefits.map((benefit) => (
          <Card key={benefit.id} className="border-l-4 border-l-yellow-500">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {getBenefitIcon(benefit.benefit_type)}
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </div>
                <Badge className={getBenefitColor(benefit.benefit_type)}>
                  Activo
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {benefit.description && (
                <p className="text-gray-700 mb-3">{benefit.description}</p>
              )}
              {benefit.value && (
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <span className="text-lg font-bold text-gray-900">{benefit.value}</span>
                </div>
              )}
              {benefit.expires_at && (
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  Expira: {new Date(benefit.expires_at).toLocaleDateString()}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
