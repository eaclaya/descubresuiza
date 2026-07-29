<x-mail::message>
@if($locale === 'en')
# Order Approved - Ready for Payment

Hello {{ $customerName }},

Great news! Your order **{{ $orderNumber }}** has been approved and is ready for payment.

## Order Details
- **Order Number:** {{ $orderNumber }}
- **Total Amount:** {{ $currency }} {{ $total }}

To complete your order, please proceed with the payment using the secure link below.

<x-mail::button :url="$paymentLink">
Complete Payment
</x-mail::button>

This payment link is secure and will expire in 24 hours. Once payment is received, you will receive a confirmation email with your order details.

If you have any questions or need assistance, please don't hesitate to contact us.

Thank you for your business!

Best regards,<br>
{{ config('app.name') }}
@else
# Pedido Aprobado - Listo para el Pago

Hola {{ $customerName }},

¡Buenas noticias! Tu pedido **{{ $orderNumber }}** ha sido aprobado y está listo para el pago.

## Detalles del Pedido
- **Número de Pedido:** {{ $orderNumber }}
- **Importe Total:** {{ $currency }} {{ $total }}

Para completar tu pedido, realiza el pago a través del enlace seguro que encontrarás abajo.

<x-mail::button :url="$paymentLink">
Completar el Pago
</x-mail::button>

Este enlace de pago es seguro y caducará en 24 horas. Una vez recibido el pago, recibirás un correo de confirmación con los detalles de tu pedido.

Si tienes alguna pregunta o necesitas ayuda, no dudes en contactarnos.

¡Gracias por confiar en nosotros!

Un cordial saludo,<br>
{{ config('app.name') }}
@endif
</x-mail::message>
