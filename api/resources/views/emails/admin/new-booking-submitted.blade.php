@component('mail::message')
# Nueva Reserva

Se ha recibido una nueva reserva en {{ config('app.name') }}.

## Detalles de la Reserva

- **Reserva #:** {{ $bookingNumber }}
- **Cliente:** {{ $customerName }}
- **Email:** {{ $customerEmail }}
- **Telefono:** {{ $customerPhone ?? 'N/A' }}

## Informacion del Tour

- **Tour:** {{ $tourName }}
- **Fecha:** {{ $bookingDate ?? 'Sin fecha' }}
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

@component('mail::button', ['url' => $adminUrl])
Ver Reserva
@endcomponent

Saludos,<br>
{{ config('app.name') }}
@endcomponent
