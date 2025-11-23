import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock, User, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/AuthContext';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from 'react-i18next';
import { useReservations } from '@/hooks/use-reservations';

interface Reservation {
  id: string;
  title: string;
  date: string;
  status: 'confirmada' | 'pendiente' | 'cancelada' | 'completada';
  location: string;
  time: string;
  people: number;
  price: number;
  image: string;
  tourId: string;
  currency?: string;
}

// Datos de ejemplo para mostrar en la interfaz (INTERNACIONALIZADO)
const dummyReservations: Reservation[] = [
  {
    id: 'res-001',
    title: 'tours.zurich', // Key para traducir
    date: '2025-05-15',
    status: 'confirmada',
    location: 'zurich.location', // Key para traducir
    time: '09:00',
    people: 2,
    price: 149,
    image: 'https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/75a7f9ea-2164-4b4f-953f-005ae73cd529.png',
    tourId: 'tour-001'
  },
  {
    id: 'res-002',
    title: 'tours.alps',
    date: '2025-06-20',
    status: 'pendiente',
    location: 'alps.location',
    time: '08:30',
    people: 3,
    price: 249,
    image: 'https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/17365199-0b9f-41a2-a12d-f1f8e9e96e2a.png',
    tourId: 'tour-002'
  }
];

export default function Bookings() {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();
  const { user } = useAuth();

  // Hook para traer reservas reales
  const { reservations, loading, error } = useReservations();

  // Redirigir si no hay usuario autenticado (seguridad)
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const statusTabs: Array<{ value: string; label: string }> = [
    { value: 'all', label: t('reservations.all') },
    { value: 'confirmada', label: t('reservations.confirmed') },
    { value: 'pendiente', label: t('reservations.pending') },
    { value: 'completada', label: t('reservations.completed') },
    { value: 'cancelada', label: t('reservations.canceled') }
  ];

  const filteredReservations = activeTab === 'all' ? reservations : reservations.filter((res) => res.status === activeTab);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmada':
        return 'bg-green-100 text-green-800';
      case 'pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelada':
        return 'bg-red-100 text-red-800';
      case 'completada':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTranslatedStatus = (status: string) => {
    switch (status) {
      case 'confirmada':
        return t('reservations.statusConfirmed');
      case 'pendiente':
        return t('reservations.statusPending');
      case 'cancelada':
        return t('reservations.statusCanceled');
      case 'completada':
        return t('reservations.statusCompleted');
      default:
        return status;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <Helmet>
        <title>{t('reservations.title')} | Descubre Suiza</title>
        <meta name="description" content={t('reservations.metaDescription', { defaultValue: 'Gestiona tus reservas y tours con Descubre Suiza' })} />
      </Helmet>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 border-l-4 border-red-600 pl-4 mb-8">{t('reservations.title')}</h1>

        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="mb-8">
            {statusTabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={activeTab}>
            {loading ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[1, 2].map((i) => (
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
            ) : error ? (
              <Card className="text-center py-12">
                <CardContent className="flex flex-col items-center">
                  <AlertCircle className="h-16 w-16 text-gray-400 mb-4" />
                  <h2 className="text-2xl font-semibold mb-2">{t('reservations.couldNotLoad')}</h2>
                  <p className="text-gray-500 mb-6">{error}</p>
                  <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => window.location.reload()}>
                    {t('reservations.tryAgain')}
                  </Button>
                </CardContent>
              </Card>
            ) : filteredReservations.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredReservations.map((reservation) => (
                  <Card key={reservation.id}>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle>{reservation.title || t('reservations.unknownTour')}</CardTitle>
                          <CardDescription>
                            {t('reservations.bookingNumber')}
                            {reservation.id}
                          </CardDescription>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                          {getTranslatedStatus(reservation.status)}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex space-x-4">
                        <img
                          src={reservation.image || '/placeholder.svg'}
                          alt={reservation.title || t('reservations.unknownTour')}
                          className="h-24 w-24 object-cover rounded"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/placeholder.svg';
                          }}
                        />
                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar className="mr-2 h-4 w-4" />
                            <span>
                              {new Date(reservation.date).toLocaleDateString(i18n.language === 'es' ? 'es-ES' : 'en-US', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                              })}
                            </span>
                          </div>

                          <div className="flex items-center text-sm text-gray-500">
                            <MapPin className="mr-2 h-4 w-4" />
                            <span>{reservation.location || t('reservations.unknownLocation')}</span>
                          </div>

                          <div className="flex items-center text-sm text-gray-500">
                            <Clock className="mr-2 h-4 w-4" />
                            <span>{reservation.time}</span>
                          </div>

                          <div className="flex items-center text-sm text-gray-500">
                            <User className="mr-2 h-4 w-4" />
                            <span>
                              {reservation.people} {reservation.people === 1 ? t('reservations.person') : t('reservations.people')}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Separator className="my-4" />

                      <div className="flex justify-between items-center">
                        <span className="font-medium">{t('reservations.totalPaid')}:</span>
                        <span className="text-lg font-bold">
                          {reservation.currency || 'CHF'}{' '}
                          {reservation.price ? reservation.price.toLocaleString('es-CH', { minimumFractionDigits: 2 }) : '0.00'}
                        </span>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline" size="sm" onClick={() => navigate(`/tours/${reservation.tourId}`)}>
                        {t('reservations.viewDetails')}
                      </Button>

                      {(reservation.status === 'confirmada' || reservation.status === 'pendiente') && (
                        <Button variant="destructive" size="sm" disabled>
                          {t('reservations.cancelReservation')}
                        </Button>
                      )}

                      {reservation.status === 'completada' && (
                        <Button variant="outline" size="sm" disabled>
                          {t('reservations.rateExperience')}
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="text-center py-12">
                <CardContent className="flex flex-col items-center">
                  <AlertCircle className="h-16 w-16 text-gray-400 mb-4" />
                  <h2 className="text-2xl font-semibold mb-2">
                    {activeTab !== 'all'
                      ? t('reservations.noReservationsStatus', { status: getTranslatedStatus(activeTab).toLowerCase() })
                      : t('reservations.noReservations')}
                  </h2>
                  <p className="text-gray-500 mb-6">{t('reservations.exploreTours')}</p>
                  <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={() => navigate('/tours')}>
                    {t('reservations.viewAvailableTours')}
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
