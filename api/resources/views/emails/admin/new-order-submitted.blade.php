@component('mail::message')
# 🧭 New Order Submitted

A new order has been placed on {{ config('app.name') }}.

## Order Details

- **Order #:** {{ $orderNumber }}
- **Customer:** {{ $customerName }}
- **Email:** {{ $customerEmail }}
- **Phone:** {{ $customerPhone ?? 'N/A' }}
- **Total:** {{ $currency }} {{ $total }}
- **Created At:** {{ $createdAt }}

## Booking Information

- **Tour(s):** {{ $tourNames ?: 'N/A' }}
- **Total Participants:** {{ $participantCount ?: 0 }}

@component('mail::button', ['url' => $adminUrl])
Review Order
@endcomponent

Thanks,<br>
{{ config('app.name') }}
@endcomponent
