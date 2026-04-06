@component('mail::message')
# Nueva Solicitud de Reserva

Se ha recibido una nueva solicitud en {{ config('app.name') }}.

## Detalles del Pedido

- **Pedido #:** {{ $orderNumber }}
- **Cliente:** {{ $customerName }}
- **Email:** {{ $customerEmail }}
- **Telefono:** {{ $customerPhone ?? 'N/A' }}

## Informacion de la Reserva

@foreach($orderItems as $item)
- **{{ $item['tourName'] }}** ({{ $item['planType'] }}) – {{ $item['tourDate'] ?? 'Fecha no definida' }} ({{ $item['participants'] }} {{ $item['participants'] === 1 ? 'participante' : 'participantes' }})
@endforeach

**Total Participantes:** {{ $participantCount ?: 0 }}

@component('mail::button', ['url' => $adminUrl])
Ver Pedido
@endcomponent

Saludos,<br>
{{ config('app.name') }}
@endcomponent
