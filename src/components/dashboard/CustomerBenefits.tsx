
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCustomerBenefits, CustomerBenefit } from "@/hooks/use-customer-benefits";
import { Crown, Gift, Star, Clock, Shield, Phone } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const getBenefitIcon = (type: string) => {
  switch (type) {
    case 'loyalty_points': return <Star className="w-5 h-5 text-yellow-500" />;
    case 'discount': return <Gift className="w-5 h-5 text-green-500" />;
    case 'priority_support': return <Phone className="w-5 h-5 text-blue-500" />;
    case 'premium': return <Crown className="w-5 h-5 text-purple-500" />;
    case 'protection': return <Shield className="w-5 h-5 text-indigo-500" />;
    default: return <Gift className="w-5 h-5 text-gray-500" />;
  }
};

const getBenefitGradient = (type: string) => {
  switch (type) {
    case 'loyalty_points': return 'from-yellow-50 to-amber-50 border-yellow-200';
    case 'discount': return 'from-green-50 to-emerald-50 border-green-200';
    case 'priority_support': return 'from-blue-50 to-sky-50 border-blue-200';
    case 'premium': return 'from-purple-50 to-violet-50 border-purple-200';
    case 'protection': return 'from-indigo-50 to-blue-50 border-indigo-200';
    default: return 'from-gray-50 to-slate-50 border-gray-200';
  }
};

export function CustomerBenefits() {
  const { benefits, isLoading } = useCustomerBenefits();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <Skeleton className="h-24 w-full" />
          </Card>
        ))}
      </div>
    );
  }

  if (!benefits || benefits.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl p-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-sm">
            <Crown className="mx-auto h-12 w-12 text-purple-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Beneficios Exclusivos
            </h3>
            <p className="text-gray-600">
              A medida que uses nuestros servicios, irás desbloqueando beneficios especiales.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Tus Beneficios</h2>
        <div className="text-sm text-purple-600 font-medium">
          {benefits.length} {benefits.length === 1 ? 'beneficio activo' : 'beneficios activos'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {benefits.map((benefit: CustomerBenefit) => (
          <Card key={benefit.id} className={`overflow-hidden border-2 bg-gradient-to-br ${getBenefitGradient(benefit.benefit_type)} hover:shadow-lg transition-all`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    {getBenefitIcon(benefit.benefit_type)}
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold text-gray-900">
                      {benefit.title}
                    </CardTitle>
                    {benefit.value && (
                      <div className="text-sm font-semibold text-indigo-600">
                        {benefit.value}
                      </div>
                    )}
                  </div>
                </div>
                {benefit.expires_at && (
                  <div className="flex items-center text-xs text-gray-500 bg-white/60 rounded-full px-2 py-1">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(benefit.expires_at).toLocaleDateString()}
                  </div>
                )}
              </div>
            </CardHeader>
            
            {benefit.description && (
              <CardContent className="pt-0">
                <p className="text-gray-700 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

export default CustomerBenefits;
