<x-mail::message>
# Quote Request Approved

Hello {{ $customerName }},

Great news! Your quote request **{{ $orderNumber }}** has been approved.

We will be in touch shortly with pricing details and next steps.

If you have any questions or need assistance, please don't hesitate to contact us.

Thank you for your interest!

Best regards,<br>
{{ config('app.name') }}
</x-mail::message>
