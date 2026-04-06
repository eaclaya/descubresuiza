@component('mail::message')
@if($locale === 'en')
# Order Confirmation

Hello {{ $customerName }},

Thank you for your order! Here are the details of your request.

## Order Details

- **Order #:** {{ $orderNumber }}

## Tour Information

@foreach($orderItems as $item)
- **{{ $item['tourName'] }}** ({{ $item['planType'] }}) – {{ $item['tourDate'] ?? 'To be confirmed' }} ({{ $item['participants'] }} {{ $item['participants'] === 1 ? 'participant' : 'participants' }})
@endforeach

**Total Participants:** {{ $participantCount ?: 0 }}

@if($notes)
## Additional Notes

{{ $notes }}
@endif

## Next Steps

Your order has been received and is being reviewed. We will contact you shortly to confirm the details.

If you have any questions, please don't hesitate to contact us.

Thank you for choosing {{ config('app.name') }}!
@else
# Confirmacion de Pedido

Hola {{ $customerName }},

Gracias por tu solicitud! Aqui tienes los detalles de tu pedido.

## Detalles del Pedido

- **Pedido #:** {{ $orderNumber }}

## Informacion del Tour

@foreach($orderItems as $item)
- **{{ $item['tourName'] }}** ({{ $item['planType'] }}) – {{ $item['tourDate'] ?? 'Por confirmar' }} ({{ $item['participants'] }} {{ $item['participants'] === 1 ? 'participante' : 'participantes' }})
@endforeach

**Total Participantes:** {{ $participantCount ?: 0 }}

@if($notes)
## Notas Adicionales

{{ $notes }}
@endif

## Proximos Pasos

Tu pedido ha sido recibido y esta siendo revisado. Nos pondremos en contacto contigo en breve para confirmar los detalles.

Si tienes alguna pregunta, no dudes en contactarnos.

Gracias por elegir {{ config('app.name') }}!
@endif

Best regards / Saludos,<br>
{{ config('app.name') }}
@endcomponent
