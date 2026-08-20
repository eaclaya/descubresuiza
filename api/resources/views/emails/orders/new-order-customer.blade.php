@extends('emails.layouts.notification', [
    'title' => $locale === 'en' ? 'Request received' : 'Solicitud recibida',
    'locale' => $locale,
])

@section('content')
    @if($locale === 'en')
        <h1 class="title">Request received</h1>
        <p class="lead">Hello {{ $customerName }},<br><br>Thank you for choosing Descubre Suiza. We have received your request and our team is reviewing all the details.</p>
    @else
        <h1 class="title">Solicitud recibida</h1>
        <p class="lead">Hola {{ $customerName }},<br><br>Gracias por confiar en Descubre Suiza. Hemos recibido tu solicitud y nuestro equipo está revisando todos los detalles.</p>
    @endif

    <div class="order-badge">{{ $orderNumber }}</div>

    <p class="label">{{ $locale === 'en' ? 'Booking details' : 'Detalles de la reserva' }}</p>
    <table role="presentation" class="panel" width="100%">
        <tr>
            <td class="panel-cell">
                @foreach($orderItems as $item)
                    <div class="row">
                        <strong>{{ $item['tourName'] }}</strong><br>
                        <span class="muted">{{ $item['planType'] }} · {{ $item['tourDate'] ?? ($locale === 'en' ? 'Date to be confirmed' : 'Fecha por confirmar') }} · {{ $item['participants'] }} {{ $locale === 'en' ? ($item['participants'] === 1 ? 'participant' : 'participants') : ($item['participants'] === 1 ? 'participante' : 'participantes') }}</span>
                    </div>
                @endforeach
                <div class="row"><strong>{{ $locale === 'en' ? 'Total participants' : 'Total de participantes' }}:</strong> {{ $participantCount ?: 0 }}</div>
            </td>
        </tr>
    </table>

    @if($notes)
        <p class="label">{{ $locale === 'en' ? 'Additional notes' : 'Notas adicionales' }}</p>
        <p class="lead">{{ $notes }}</p>
    @endif

    <p class="label">{{ $locale === 'en' ? 'What happens next?' : '¿Qué ocurre ahora?' }}</p>
    <p class="lead">{{ $locale === 'en' ? 'We will contact you shortly to confirm availability and next steps.' : 'Te contactaremos en breve para confirmar disponibilidad y próximos pasos.' }}</p>

    <div class="button-wrap">
        <a class="button" href="{{ $customerUrl }}">{{ $locale === 'en' ? 'View my order' : 'Consultar mi pedido' }}</a>
        <p class="fallback">{{ $locale === 'en' ? 'If the button does not work, copy this link:' : 'Si el botón no funciona, copia este enlace:' }}<br><a href="{{ $customerUrl }}">{{ $customerUrl }}</a></p>
    </div>
@endsection
