@extends('emails.layouts.notification', ['title' => 'Nuevo pago recibido', 'locale' => 'es'])

@section('content')
    <h1 class="title">Nuevo pago recibido</h1>
    <p class="lead">El pago del pedido <strong>{{ $orderNumber }}</strong> se ha procesado correctamente.</p>

    <div class="order-badge">{{ $currency }} {{ $total }} · Pagado</div>

    <p class="label">Detalles del pedido</p>
    <table role="presentation" class="panel" width="100%">
        <tr>
            <td class="panel-cell">
                <div class="row"><strong>{{ $customerName }}</strong></div>
                <div class="row"><a href="mailto:{{ $customerEmail }}">{{ $customerEmail }}</a></div>
                <div class="row"><strong>Importe total:</strong> {{ $currency }} {{ $total }}</div>
                <div class="row"><strong>Fecha del pago:</strong> {{ $paidAt ?: 'No disponible' }}</div>
            </td>
        </tr>
    </table>

    <p class="label">Información de la reserva</p>
    <table role="presentation" class="panel" width="100%">
        <tr>
            <td class="panel-cell">
                <div class="row"><strong>Tour:</strong> {{ $tourNames ?: 'No disponible' }}</div>
                <div class="row"><strong>Total de participantes:</strong> {{ $participantCount ?: 0 }}</div>
            </td>
        </tr>
    </table>

    <div class="button-wrap">
        <a class="button" href="{{ $adminUrl }}">Abrir pedido en administración</a>
        <p class="fallback">Si el botón no funciona, copia este enlace:<br><a href="{{ $adminUrl }}">{{ $adminUrl }}</a></p>
    </div>

    <p class="fallback" style="margin-top:28px; text-align:center;">Notificación automática enviada al equipo de administración al procesarse correctamente un pago.</p>
@endsection
