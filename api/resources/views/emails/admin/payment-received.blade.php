@component('mail::message')
# 💰 New Payment Received

A payment has been successfully collected for order **#{{ $orderNumber }}**.

## Order Details

- **Customer:** {{ $customerName }}
- **Email:** {{ $customerEmail }}
- **Total Amount:** {{ $currency }} {{ $total }}
- **Payment Date:** {{ $paidAt }}

## Booking Information

- **Tour(s):** {{ $tourNames }}
- **Total Participants:** {{ $participantCount }}

@component('mail::button', ['url' => $adminUrl])
View Order in Admin Panel
@endcomponent

---

This is an automated notification sent to all administrators when a payment is successfully processed.

Thanks,<br>
{{ config('app.name') }}
@endcomponent
