<?php

namespace App\Listeners;

use App\Events\PaymentProcessed;
use App\Models\Notification;
use Illuminate\Support\Facades\Log;

class SendPaymentSuccessNotification
{
    public function handle(PaymentProcessed $event): void
    {
        $payment = $event->payment;
        $order = $payment->order;

        // Create notification for user
        if ($order->user_id) {
            Notification::create([
                'user_id' => $order->user_id,
                'type' => 'payment_success',
                'title' => '¡Pago Exitoso!',
                'message' => "Tu pago de {$payment->currency} {$payment->amount} ha sido procesado exitosamente.",
                'data' => [
                    'payment_id' => $payment->id,
                    'order_number' => $order->order_number,
                    'amount' => $payment->amount,
                ],
            ]);
        }

        Log::info('Payment success notification created', [
            'payment_id' => $payment->id,
            'order_id' => $order->id,
        ]);

        // TODO: Enviar email de confirmación de pago
        // Mail::to($order->customer_email)->send(new PaymentSuccess($payment));
    }
}
