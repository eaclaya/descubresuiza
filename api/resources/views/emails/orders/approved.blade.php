<x-mail::message>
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
</x-mail::message>
