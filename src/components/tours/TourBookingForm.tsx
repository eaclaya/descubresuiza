import React, { useState, useEffect } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { format, startOfToday } from 'date-fns';
import { es, enUS, fr, de } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Mail, AlertCircle, Check, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useTranslation } from 'react-i18next';
import { Locale } from 'date-fns';
import { useAuth } from '@/components/AuthContext';
import { apiClient } from '@/lib/api-client';
import { useQueryClient } from '@tanstack/react-query';

export interface TourBookingFormProps {
  tourId: number;
  tourSlug: string;
  tourTitle: string;
  planId?: string;
  planName?: string;
  tourImage?: string;
  planPricing?: Record<string, { adultPrice?: number; childPrice?: number }>;
  maxParticipants?: number;
}

// Objeto para mapear los locales de i18n a los de date-fns
const locales: Record<string, Locale> = {
  es,
  en: enUS,
  de,
  fr
};

interface ManualPrices {
  [key: string]: number | null | undefined;
}

const TourBookingForm: React.FC<TourBookingFormProps> = ({ tourId, tourSlug, tourTitle, tourImage, maxParticipants }) => {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const [date, setDate] = useState<Date>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [planId, setPlanId] = useState<string>();
  const [planName, setPlanName] = useState<string>();
  const [pricingMode, setPricingMode] = useState<'per_person' | 'manual'>('per_person');
  const [planPricing, setPlanPricing] = useState<{ adultPrice?: number; childPrice?: number }>({});
  const [manualPrices, setManualPrices] = useState<ManualPrices | null>(null);
  const [allowDirectPayment, setAllowDirectPayment] = useState(false);
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.profile?.phone || '');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const totalParticipants = adults + children;

  // Obtener el locale actual para date-fns
  const currentLocale = locales[i18n.language] || es;

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name || '');
      setCustomerEmail((prev) => prev || user.email || '');
      setCustomerPhone((prev) => prev || user.profile?.phone || '');
    }
  }, [user]);

  useEffect(() => {
    const handlePlanSelected = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setPlanId(detail.planId);
      setPlanName(detail.planName);
      setPricingMode(detail.pricingMode ?? 'per_person');
      setPlanPricing({
        adultPrice: detail.adultPrice,
        childPrice: detail.childPrice
      });
      setManualPrices(detail.manualPrices ?? null);
      setAllowDirectPayment(!!detail.allowDirectPayment);
    };

    document.addEventListener('plan-selected', handlePlanSelected);

    return () => {
      document.removeEventListener('plan-selected', handlePlanSelected);
    };
  }, []);

  // Construir URL con parámetros para el formulario de contacto
  const contactUrlWithParams = () => {
    const params = new URLSearchParams();
    params.append('tourId', tourSlug);
    params.append('tourTitle', tourTitle);
    if (date) {
      params.append('date', format(date, 'dd/MM/yyyy'));
    }
    if (planId) {
      params.append('planType', planId);
    }
    if (planName) {
      params.append('planName', planName);
    }
    if (tourImage) {
      params.append('tourImage', tourImage);
    }
    params.append('adults', adults.toString());
    params.append('children', children.toString());

    return `/contacto?${params.toString()}`;
  };

  const isFormComplete = () => {
    // Allow both authenticated users and guests with valid contact info
    const hasValidContactInfo = !!customerName.trim() && !!customerEmail.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail);

    // Check if manual pricing has a valid price for the group size
    const hasValidManualPrice =
      pricingMode !== 'manual' ||
      !manualPrices ||
      getManualPriceForSize(totalParticipants) !== null;

    return (
      !!date &&
      !!planId &&
      !!planName &&
      (!maxParticipants || totalParticipants <= maxParticipants) &&
      hasValidContactInfo &&
      hasValidManualPrice
    );
  };

  const getIncompleteMessage = () => {
    if (!planId) return t('booking.selectPlan');
    if (!date) return t('booking.selectDateToContinue');
    if (maxParticipants && totalParticipants > maxParticipants) return t('booking.maxParticipantsError', { count: maxParticipants });
    if (pricingMode === 'manual' && manualPrices && getManualPriceForSize(totalParticipants) === null) {
      return t('booking.groupSizeNotAvailable', { defaultValue: 'Este tamaño de grupo no está disponible para este plan' });
    }
    if (!customerName.trim() || !customerEmail.trim()) return t('contact.form.fillRequiredFields');
    if (customerEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) return 'Por favor, introduce un email válido';
    return '';
  };

  const calculateTotal = () => {
    const totalParticipants = adults + children;

    // Manual pricing: use fixed price by group size
    if (pricingMode === 'manual' && manualPrices) {
      const key = String(totalParticipants);
      const manualPrice = manualPrices[key];
      if (manualPrice !== null && manualPrice !== undefined) {
        return manualPrice;
      }
      // Fallback: find nearest lower price
      for (let i = totalParticipants; i >= 1; i--) {
        const fallbackPrice = manualPrices[String(i)];
        if (fallbackPrice !== null && fallbackPrice !== undefined) {
          return fallbackPrice;
        }
      }
    }

    // Per-person pricing (default)
    const adultPrice = planPricing.adultPrice ?? planPricing.childPrice ?? 0;
    const childPrice = planPricing.childPrice ?? adultPrice;
    return adultPrice * adults + childPrice * children;
  };

  // Get the price for a specific group size (for displaying manual pricing breakdown)
  const getManualPriceForSize = (size: number): number | null => {
    if (!manualPrices) return null;
    const price = manualPrices[String(size)];
    return price !== null && price !== undefined ? price : null;
  };

  const canAddParticipant = (countToAdd: number) => {
    if (!maxParticipants) return true;
    return totalParticipants + countToAdd <= maxParticipants;
  };

  useEffect(() => {
    if (!maxParticipants) return;
    if (totalParticipants <= maxParticipants) return;

    const excess = totalParticipants - maxParticipants;
    const reduceChildren = Math.min(children, excess);
    const remaining = excess - reduceChildren;

    if (reduceChildren > 0) {
      setChildren(children - reduceChildren);
    }
    if (remaining > 0) {
      setAdults(Math.max(1, adults - remaining));
    }
  }, [maxParticipants, totalParticipants, children, adults]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const incompleteMessage = getIncompleteMessage();
    if (!isFormComplete() || !date) {
      setError(incompleteMessage || t('booking.selectPlan'));
      return;
    }

    setIsSubmitting(true);

    try {
      if (maxParticipants && totalParticipants > maxParticipants) {
        setError(t('booking.maxParticipantsError', { count: maxParticipants }));
        setIsSubmitting(false);
        return;
      }

      const payload = {
        customer_name: customerName.trim(),
        customer_email: customerEmail.trim(),
        customer_phone: customerPhone?.trim() || null,
        notes: specialRequests.trim() ? specialRequests.trim() : null,
        items: [
          {
            tour_id: tourId,
            tour_date: format(date, 'yyyy-MM-dd'),
            participants: adults + children,
            adults,
            children,
            plan_type: planId,
            participant_details: [],
            special_requests: planName ? `Plan: ${planName}${specialRequests ? ` - ${specialRequests}` : ''}` : specialRequests || null
          }
        ]
      };

      let response: any;

      if (user) {
        // Authenticated user - use regular order endpoint
        response = await apiClient.createOrder<any>(payload);
        if (user.id) {
          queryClient.invalidateQueries({ queryKey: ['user-reservations', user.id] });
        }
      } else {
        // Guest user - use guest order endpoint
        response = await apiClient.createGuestOrder<any>(payload);
        // Store email in session for order lookup
        sessionStorage.setItem('guest_order_email', customerEmail.trim());
      }

      const order = (response as any)?.data ?? response;

      setSuccess(t('booking.success'));

      if (order?.stripe_payment_link && allowDirectPayment) {
        toast({
          title: t('booking.redirectingToPayment') || t('booking.success'),
          description: t('booking.payNowWithStripe') || 'Te llevamos al checkout para completar el pago.'
        });
        window.location.href = order.stripe_payment_link;
        return;
      }

      toast({
        title: t('booking.success'),
        description: user ? t('reservations.viewAvailableTours') : 'Te enviaremos los detalles a tu email.'
      });
      setSpecialRequests('');

      // Navigate to order confirmation for guests
      if (!user && order?.order_number) {
        navigate(`/orders/${order.order_number}/payment-success`);
      }
    } catch (err: any) {
      const message = err?.message || t('booking.error');
      setError(message);
      toast({
        variant: 'destructive',
        title: t('booking.error'),
        description: message
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form id="booking-form" className="space-y-4" onSubmit={handleSubmit}>
      {!planId && !planName ? (
        <Alert variant="default" className="bg-amber-50 border border-amber-200">
          <AlertCircle className="h-4 w-4 text-amber-700" />
          <AlertDescription className="text-sm text-amber-700">{t('booking.selectPlanMsg')}</AlertDescription>
        </Alert>
      ) : (
        <Alert variant="default" className="bg-green-50 border border-green-200">
          <Check className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-sm">
            <span className="font-medium">{t('booking.planSelected')}</span> {planName}
          </AlertDescription>
        </Alert>
      )}

      {!user && (
        <Alert variant="default" className="bg-blue-50 border border-blue-200">
          <AlertCircle className="h-4 w-4 text-blue-700" />
          <AlertDescription className="text-sm text-blue-700">
            Puedes reservar como invitado o{' '}
            <Link to="/login" className="underline font-medium text-blue-800">
              iniciar sesión
            </Link>
            {' '}para acceder a tu historial de reservas.
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <Label>{t('booking.guests') || 'Personas'}</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-between mt-1" type="button">
                  <span className="text-left">
                    {adults} {t('booking.adults') || 'adultos'} · {children} {t('booking.children') || 'niños'}
                  </span>
                  <span className="text-xs text-muted-foreground">{t('booking.edit') || 'Editar'}</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{t('booking.adults') || 'Adultos'}</p>
                      <p className="text-xs text-muted-foreground">{t('booking.ageAdult') || '12+ años'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        aria-label="Remove adult"
                      >
                        -
                      </Button>
                      <span className="w-8 text-center font-semibold">{adults}</span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => {
                          if (canAddParticipant(1)) {
                            setAdults(adults + 1);
                          }
                        }}
                        disabled={!canAddParticipant(1)}
                        aria-label="Add adult"
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{t('booking.children') || 'Niños'}</p>
                      <p className="text-xs text-muted-foreground">{t('booking.ageChild') || '0-11 años'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        aria-label="Remove child"
                      >
                        -
                      </Button>
                      <span className="w-8 text-center font-semibold">{children}</span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => {
                          if (canAddParticipant(1)) {
                            setChildren(children + 1);
                          }
                        }}
                        disabled={!canAddParticipant(1)}
                        aria-label="Add child"
                      >
                        +
                      </Button>
                    </div>
                  </div>
                  {maxParticipants && (
                    <p className="text-xs text-muted-foreground">
                      {t('booking.maxParticipants', { count: maxParticipants })}
                    </p>
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Fecha</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant={'outline'} className={cn('w-full justify-start text-left font-normal', !date && 'text-muted-foreground')}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, 'PPP', { locale: currentLocale }) : <span>{t('booking.selectDate')}</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                disabled={(day) => day < startOfToday()}
                locale={currentLocale}
              />
            </PopoverContent>
          </Popover>
          {!date && <p className="text-xs text-amber-600">{t('booking.requiredField')}</p>}
          <p className="text-xs text-gray-500">{t('booking.approxDate')}</p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-gray-700">{t('booking.contactInfo')}</h4>
          <div className="space-y-2">
            <Label htmlFor="booking-name">{t('booking.nameLabel')}</Label>
            <Input
              id="booking-name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={t('contact.form.namePlaceholder')}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="booking-email">{t('booking.emailLabel')}</Label>
            <Input
              id="booking-email"
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder={t('contact.form.emailPlaceholder')}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="booking-phone">{t('booking.phoneLabel')}</Label>
            <Input
              id="booking-phone"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder={t('contact.form.phonePlaceholder')}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="booking-special-requests">{t('booking.specialRequests')}</Label>
          <Textarea
            id="booking-special-requests"
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            placeholder={t('booking.specialRequestsPlaceholder')}
            rows={3}
          />
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-md p-3 text-sm flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">{t('booking.summary', { defaultValue: 'Resumen' })}</p>
            <p className="text-gray-600">
              {adults} {'adultos'} · {children} {'niños'}
            </p>
            {pricingMode === 'manual' && (
              <p className="text-xs text-gray-500">
                {t('booking.groupPricing', { defaultValue: 'Precio por grupo' })}
              </p>
            )}
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">{planName || t('booking.planSelected')}</p>
            {pricingMode === 'manual' && manualPrices && getManualPriceForSize(adults + children) === null ? (
              <p className="text-sm text-amber-600">
                {t('booking.groupSizeNotAvailable', { defaultValue: 'Tamaño de grupo no disponible' })}
              </p>
            ) : (
              <p className="text-lg font-semibold text-red-600">CHF {calculateTotal().toFixed(2)}</p>
            )}
          </div>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="bg-green-50 border-green-200">
          <Check className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-sm text-green-700">{success}</AlertDescription>
        </Alert>
      )}

      <div className="pt-4">
        {allowDirectPayment ? (
          <Button type="submit" className="w-full bg-red-600" disabled={!isFormComplete() || isSubmitting}>
            <CreditCard className="mr-2 h-4 w-4" />
            Pagar ahora
          </Button>
        ) : (
          <Button type="submit" className="w-full bg-red-600" disabled={!isFormComplete() || isSubmitting}>
            <Mail className="mr-2 h-4 w-4" />
            Reservar
          </Button>
        )}

        {!isFormComplete() && <p className="text-center text-sm mt-2 text-amber-600">{getIncompleteMessage()}</p>}

        <p className="text-center text-sm mt-3 text-gray-500">
          {t('booking.contactDirectly')}{' '}
          <Link to={contactUrlWithParams()} className="text-red-600 hover:underline">
            {t('booking.contactForm')}
          </Link>
        </p>
      </div>
    </form>
  );
};

export default TourBookingForm;
