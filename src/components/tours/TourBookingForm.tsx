import React, { useState, useEffect } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { format, startOfToday } from 'date-fns';
import { es, enUS, fr, de } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Mail, AlertCircle, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Link, useNavigate } from 'react-router-dom';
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
  tourImage?: string;
  maxParticipants?: number;
}

const locales: Record<string, Locale> = {
  es,
  en: enUS,
  de,
  fr
};

const getTomorrowDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow;
};

const TourBookingForm: React.FC<TourBookingFormProps> = ({ tourId, tourSlug, tourTitle, tourImage, maxParticipants }) => {
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [date, setDate] = useState<Date>(getTomorrowDate());
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [planId, setPlanId] = useState<string>();
  const [planName, setPlanName] = useState<string>();
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.profile?.phone || '');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const totalParticipants = adults + children;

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
    };

    document.addEventListener('plan-selected', handlePlanSelected);
    return () => {
      document.removeEventListener('plan-selected', handlePlanSelected);
    };
  }, []);

  const isFormComplete = () => {
    const hasValidContactInfo = !!customerName.trim() && !!customerEmail.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail);

    return (
      !!date &&
      !!planId &&
      !!planName &&
      (!maxParticipants || totalParticipants <= maxParticipants) &&
      hasValidContactInfo
    );
  };

  const getIncompleteMessage = () => {
    if (!planId) return t('booking.selectPlan');
    if (!date) return t('booking.selectDateToContinue');
    if (maxParticipants && totalParticipants > maxParticipants) return t('booking.maxParticipantsError', { count: maxParticipants });
    if (!customerName.trim() || !customerEmail.trim()) return t('contact.form.fillRequiredFields');
    if (customerEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) return 'Por favor, introduce un email válido';
    return '';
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
        response = await apiClient.createOrder<any>(payload);
        if (user.id) {
          queryClient.invalidateQueries({ queryKey: ['user-reservations', user.id] });
        }
      } else {
        response = await apiClient.createGuestOrder<any>(payload);
        sessionStorage.setItem('guest_order_email', customerEmail.trim());
      }

      const order = (response as any)?.data ?? response;

      setSuccess(t('booking.success'));

      toast({
        title: t('booking.success'),
        description: user ? t('reservations.viewAvailableTours') : 'Te enviaremos los detalles a tu email.'
      });
      setSpecialRequests('');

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
            {t('booking.guestAlert', 'Puedes reservar como invitado o')}{' '}
            <Link to="/login" className="underline font-medium text-blue-800">
              {t('navigation.login', 'iniciar sesión')}
            </Link>
            {' '}{t('booking.guestAlertSuffix', 'para acceder a tu historial de reservas.')}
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
                    {adults} {t('booking.adults', 'Adults').toLowerCase()} · {children} {t('booking.children', 'Children').toLowerCase()}
                  </span>
                  <span className="text-xs text-muted-foreground">{t('booking.edit', 'Editar')}</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{t('booking.adults', 'Adultos')}</p>
                      <p className="text-xs text-muted-foreground">{t('booking.ageAdult', '12+ años')}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button type="button" variant="outline" size="icon" onClick={() => setAdults(Math.max(1, adults - 1))} aria-label="Remove adult">-</Button>
                      <span className="w-8 text-center font-semibold">{adults}</span>
                      <Button type="button" variant="outline" size="icon" onClick={() => { if (canAddParticipant(1)) setAdults(adults + 1); }} disabled={!canAddParticipant(1)} aria-label="Add adult">+</Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{t('booking.children', 'Niños')}</p>
                      <p className="text-xs text-muted-foreground">{t('booking.ageChild', '0-11 años')}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button type="button" variant="outline" size="icon" onClick={() => setChildren(Math.max(0, children - 1))} aria-label="Remove child">-</Button>
                      <span className="w-8 text-center font-semibold">{children}</span>
                      <Button type="button" variant="outline" size="icon" onClick={() => { if (canAddParticipant(1)) setChildren(children + 1); }} disabled={!canAddParticipant(1)} aria-label="Add child">+</Button>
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
          <Label htmlFor="date">{t('booking.dateLabel', 'Fecha')}</Label>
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
                disabled={(day) => day < getTomorrowDate()}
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
            <Input id="booking-name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder={t('contact.form.namePlaceholder')} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="booking-email">{t('booking.emailLabel')}</Label>
            <Input id="booking-email" type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder={t('contact.form.emailPlaceholder')} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="booking-phone">{t('booking.phoneLabel')}</Label>
            <Input id="booking-phone" type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder={t('contact.form.phonePlaceholder')} />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="booking-special-requests">{t('booking.specialRequests')}</Label>
          <Textarea id="booking-special-requests" value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} placeholder={t('booking.specialRequestsPlaceholder')} rows={3} />
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-md p-3 text-sm flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">{t('booking.summary', 'Resumen')}</p>
            <p className="text-gray-600">
              {adults} {t('booking.adultsLabel', 'adultos')} · {children} {t('booking.childrenLabel', 'niños')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">{planName || t('booking.planSelected')}</p>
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
        <Button type="submit" className="w-full bg-red-600" disabled={!isFormComplete() || isSubmitting}>
          <Mail className="mr-2 h-4 w-4" />
          {t('booking.requestQuote', 'Solicitar presupuesto')}
        </Button>

        {!isFormComplete() && <p className="text-center text-sm mt-2 text-amber-600">{getIncompleteMessage()}</p>}

        <p className="text-center text-sm mt-3 text-gray-500">
          {t('booking.contactDirectly')}{' '}
          <Link to={`/contacto?tourId=${tourSlug}&tourTitle=${tourTitle}`} className="text-red-600 hover:underline">
            {t('booking.contactForm')}
          </Link>
        </p>
      </div>
    </form>
  );
};

export default TourBookingForm;
