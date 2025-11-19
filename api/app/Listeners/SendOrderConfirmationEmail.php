<?php

namespace App\Listeners;

use App\Events\OrderConfirmed;
use App\Models\Notification;
use Illuminate\Support\Facades\Log;

class SendOrderConfirmationEmail
{
    public function handle(OrderConfirmed $event): void
    {
        $order = $event->order;

        // Create notification for user
        if ($order->user_id) {
            Notification::create([
                'user_id' => $order->user_id,
                'type' => 'order_confirmation',
                'title' => '¡Orden Confirmada!',
                'message' => "Tu orden #{$order->order_number} ha sido confirmada exitosamente.",
                'data' => [
                    'order_id' => $order->id,
                    'order_number' => $order->order_number,
                    'total' => $order->total,
                ],
            ]);
        }

        Log::info('Order confirmation notification created', [
            'order_id' => $order->id,
            'order_number' => $order->order_number,
        ]);

        // TODO: Enviar email real cuando configures SMTP/SES
        // Mail::to($order->customer_email)->send(new OrderConfirmation($order));
    }
}
