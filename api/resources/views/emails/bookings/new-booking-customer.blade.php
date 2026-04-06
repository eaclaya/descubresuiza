@component('mail::message')
@if($locale === 'en')
# Booking Confirmation

Hello {{ $customerName }},

Thank you for your booking! Here are the details of your reservation.

## Booking Details

- **Booking #:** {{ $bookingNumber }}
- **Tour:** {{ $tourName }}
- **Date:** {{ $bookingDate ?? 'To be confirmed' }}
- **Participants:** {{ $participants }}

## Pricing Summary

- **Price per person:** {{ $currency }} {{ $pricePerPerson }}
- **Subtotal:** {{ $currency }} {{ $subtotal }}
- **VAT (7.7%):** {{ $currency }} {{ $tax }}
- **Total:** {{ $currency }} {{ $total }}

@if($specialRequests)
## Special Requests

{{ $specialRequests }}
@endif

## Next Steps

Your booking has been received and is being processed. We will contact you shortly to confirm the details and arrange payment.

If you have any questions, please don't hesitate to contact us.

Thank you for choosing {{ config('app.name') }}!
@else
# Confirmacion de Reserva

Hola {{ $customerName }},

Gracias por tu reserva! Aqui tienes los detalles de tu reservacion.

## Detalles de la Reserva

- **Reserva #:** {{ $bookingNumber }}
- **Tour:** {{ $tourName }}
- **Fecha:** {{ $bookingDate ?? 'Por confirmar' }}
- **Participantes:** {{ $participants }}

## Resumen de Precio

- **Precio por persona:** {{ $currency }} {{ $pricePerPerson }}
- **Subtotal:** {{ $currency }} {{ $subtotal }}
- **IVA (7.7%):** {{ $currency }} {{ $tax }}
- **Total:** {{ $currency }} {{ $total }}

@if($specialRequests)
## Solicitudes Especiales

{{ $specialRequests }}
@endif

## Proximos Pasos

Tu reserva ha sido recibida y esta siendo procesada. Nos pondremos en contacto contigo en breve para confirmar los detalles y coordinar el pago.

Si tienes alguna pregunta, no dudes en contactarnos.

Gracias por elegir {{ config('app.name') }}!
@endif

Best regards / Saludos,<br>
{{ config('app.name') }}
@endcomponent
