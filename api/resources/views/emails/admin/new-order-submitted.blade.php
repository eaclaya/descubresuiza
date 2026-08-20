@extends('emails.layouts.notification', ['title' => 'Nueva solicitud de reserva', 'locale' => 'es'])

@section('content')
    <h1 class="title">Nueva solicitud de reserva</h1>
    <p class="lead">Se ha recibido una nueva solicitud y está pendiente de revisión.</p>

    <div class="order-badge">{{ $orderNumber }} · Pendiente</div>

    <p class="label">Datos del cliente</p>
    <table role="presentation" class="panel" width="100%">
        <tr>
            <td class="panel-cell">
                <div class="row"><strong>{{ $customerName }}</strong></div>
                <div class="row"><a href="mailto:{{ $customerEmail }}">{{ $customerEmail }}</a></div>
                <div class="row"><span class="muted">{{ $customerPhone ?: 'Teléfono no indicado' }}</span></div>
            </td>
        </tr>
    </table>

    <p class="label">Detalles de la reserva</p>
    <table role="presentation" class="panel" width="100%">
        <tr>
            <td class="panel-cell">
                @foreach($orderItems as $item)
                    <div class="row">
                        <strong>{{ $item['tourName'] }}</strong><br>
                        <span class="muted">{{ $item['planType'] }} · {{ $item['tourDate'] ?? 'Fecha por confirmar' }} · {{ $item['participants'] }} {{ $item['participants'] === 1 ? 'participante' : 'participantes' }}</span>
                    </div>
                @endforeach
                <div class="row"><strong>Total de participantes:</strong> {{ $participantCount ?: 0 }}</div>
            </td>
        </tr>
    </table>

    <div class="button-wrap">
        <a class="button" href="{{ $adminUrl }}">Abrir pedido en administración</a>
        <p class="fallback">Si el botón no funciona, copia este enlace:<br><a href="{{ $adminUrl }}">{{ $adminUrl }}</a></p>
    </div>
@endsection
