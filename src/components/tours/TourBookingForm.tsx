
import React, { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { es, enUS, fr, de } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Mail, AlertCircle, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useTranslation } from "react-i18next";
import { Locale } from "date-fns";

export interface TourBookingFormProps {
  tourId: string;
  tourTitle: string;
  planId?: string;
  planName?: string;
  tourImage?: string;
}

// Objeto para mapear los locales de i18n a los de date-fns
const locales: Record<string, Locale> = {
  es,
  en: enUS,
  de,
  fr
};

const TourBookingForm: React.FC<TourBookingFormProps> = ({ tourId, tourTitle, tourImage }) => {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [numPeople, setNumPeople] = useState(1);
  const [planId, setPlanId] = useState<string>();
  const [planName, setPlanName] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Obtener el locale actual para date-fns
  const currentLocale = locales[i18n.language] || es;

  useEffect(() => {
    const handlePlanSelected = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setPlanId(detail.planId);
      setPlanName(detail.planName);
    };

    document.addEventListener("plan-selected", handlePlanSelected);

    return () => {
      document.removeEventListener("plan-selected", handlePlanSelected);
    };
  }, []);

  // Construir URL con parámetros para el formulario de contacto
  const contactUrlWithParams = () => {
    const params = new URLSearchParams();
    params.append("tourId", tourId);
    params.append("tourTitle", tourTitle);
    if (date) {
      params.append("date", format(date, 'dd/MM/yyyy'));
    }
    if (planId) {
      params.append("planType", planId);
    }
    if (planName) {
      params.append("planName", planName);
    }
    if (tourImage) {
      params.append("tourImage", tourImage);
    }
    params.append("numPeople", numPeople.toString());
    
    return `/contacto?${params.toString()}`;
  };

  const isFormComplete = () => {
    return !!date && !!planId && !!planName;
  };

  return (
    <div id="booking-form" className="space-y-4">
      {!planId && !planName ? (
        <Alert variant="default" className="bg-amber-50 border border-amber-200">
          <AlertCircle className="h-4 w-4 text-amber-700" />
          <AlertDescription className="text-sm text-amber-700">
            {t('booking.selectPlanMsg')}
          </AlertDescription>
        </Alert>
      ) : (
        <Alert variant="default" className="bg-green-50 border border-green-200">
          <Check className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-sm">
            <span className="font-medium">{t('booking.planSelected')}</span> {planName}
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="date">{t('booking.date')}</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP", { locale: currentLocale }) : <span>{t('booking.selectDate')}</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                disabled={(date) => date < new Date()}
                locale={currentLocale}
              />
            </PopoverContent>
          </Popover>
          {!date && (
            <p className="text-xs text-amber-600">{t('booking.requiredField')}</p>
          )}
          <p className="text-xs text-gray-500">{t('booking.approxDate')}</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="numPeople">{t('booking.peopleCount')}</Label>
          <div className="flex">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setNumPeople(Math.max(1, numPeople - 1))}
              className="rounded-r-none"
            >
              -
            </Button>
            <div className="flex-1 flex items-center justify-center border-y border-input">
              <span className="font-medium">{numPeople}</span>
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setNumPeople(Math.min(10, numPeople + 1))}
              className="rounded-l-none"
            >
              +
            </Button>
          </div>
        </div>

        <div className="pt-4">
          <Button 
            asChild
            className="w-full bg-red-600 hover:bg-red-700"
            disabled={!isFormComplete()}
          >
            <Link to={contactUrlWithParams()}>
              <Mail className="mr-2 h-4 w-4" /> {t('booking.request')}
            </Link>
          </Button>
          
          {!isFormComplete() && (
            <p className="text-center text-sm mt-2 text-amber-600">
              {!planId 
                ? t('booking.selectPlan') 
                : !date 
                  ? t('booking.selectDateToContinue') 
                  : ""}
            </p>
          )}
          
          <p className="text-center text-sm mt-3 text-gray-500">
            {t('booking.contactDirectly')}{" "}
            <Link to="/contacto" className="text-red-600 hover:underline">
              {t('booking.contactForm')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TourBookingForm;
