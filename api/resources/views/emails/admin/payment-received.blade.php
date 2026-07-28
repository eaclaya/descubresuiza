@component('mail::message')
# 💰 Nuevo Pago Recibido

Se ha cobrado correctamente el pago del pedido **#{{ $orderNumber }}**.

## Detalles del Pedido

- **Cliente:** {{ $customerName }}
- **Email:** {{ $customerEmail }}
- **Importe Total:** {{ $currency }} {{ $total }}
- **Fecha de Pago:** {{ $paidAt }}

## Informacion de la Reserva

- **Tour(s):** {{ $tourNames }}
- **Total Participantes:** {{ $participantCount }}

@component('mail::button', ['url' => $adminUrl])
Ver Pedido en el Panel de Administracion
@endcomponent

---

Esta es una notificacion automatica enviada a todos los administradores cuando se procesa un pago correctamente.

Gracias,<br>
{{ config('app.name') }}
@endcomponent
