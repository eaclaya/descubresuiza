
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCustomerBenefits } from "@/hooks/use-customer-benefits";
import { Skeleton } from "@/components/ui/skeleton";
import { Gift, Star, Calendar, Percent } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const getBenefitIcon = (type: string) => {
  switch (type) {
    case 'points': return <Star className="h-5 w-5" />;
    case 'discount': return <Percent className="h-5 w-5" />;
    case 'exclusive_access': return <Gift className="h-5 w-5" />;
    default: return <Gift className="h-5 w-5" />;
  }
};

const getBenefitTypeText = (type: string) => {
  switch (type) {
    case 'points': return 'Puntos';
    case 'discount': return 'Descuento';
    case 'exclusive_access': return 'Acceso Exclusivo';
    default: return type;
  }
};

export const CustomerBenefits = () => {
  const { benefits, isLoading } = useCustomerBenefits();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (benefits.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No tienes beneficios activos</p>
          <p className="text-sm text-gray-400">
            Realiza más reservas para desbloquear ventajas exclusivas
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">Mis Ventajas</h3>
      
      {benefits.map((benefit) => (
        <Card key={benefit.id} className="border-l-4 border-l-red-500">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-red-600">
                  {getBenefitIcon(benefit.benefit_type)}
                </div>
                <div>
                  <CardTitle className="text-base">{benefit.title}</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">
                      {getBenefitTypeText(benefit.benefit_type)}
                    </Badge>
                    {benefit.value && (
                      <Badge className="bg-red-100 text-red-800 text-xs">
                        {benefit.value}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              
              {benefit.expires_at && (
                <div className="text-right text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Expira:</span>
                  </div>
                  <span className="font-medium">
                    {format(new Date(benefit.expires_at), "dd/MM/yyyy", { locale: es })}
                  </span>
                </div>
              )}
            </div>
          </CardHeader>
          
          {benefit.description && (
            <CardContent className="pt-0">
              <p className="text-gray-700 text-sm">{benefit.description}</p>
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  );
};
