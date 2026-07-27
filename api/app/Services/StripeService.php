<?php

namespace App\Services;

use Stripe\StripeClient;
use Stripe\PaymentIntent;
use App\Models\Order;
use App\Models\Payment;
use Illuminate\Support\Facades\Log;

class StripeService
{
    protected StripeClient $stripe;

    public function __construct()
    {
        $this->stripe = new StripeClient(
            config('services.stripe.secret_key')
        );
    }

    /**
     * Create a payment intent for an order
     */
    public function createPaymentIntent(Order $order): PaymentIntent
    {
        $amountInCents = (int) ($order->total * 100);

        $paymentIntent = $this->stripe->paymentIntents->create([
            'amount' => $amountInCents,
            'currency' => strtolower($order->currency),
            'automatic_payment_methods' => [
                'enabled' => true,
            ],
            'metadata' => [
                'order_id' => $order->id,
                'order_number' => $order->order_number,
                'customer_email' => $order->customer_email,
            ],
            'description' => "Order #{$order->order_number} - {$order->customer_name}",
            'receipt_email' => $order->customer_email,
        ]);

        // Store payment record
        Payment::create([
            'order_id' => $order->id,
            'stripe_payment_intent_id' => $paymentIntent->id,
            'amount' => $order->total,
            'currency' => $order->currency,
            'status' => 'pending',
            'stripe_metadata' => $paymentIntent->metadata->toArray(),
        ]);

        return $paymentIntent;
    }

    /**
     * Retrieve a Checkout Session so a payment can be confirmed straight from the
     * success page, without waiting on the asynchronous webhook.
     */
    public function retrieveCheckoutSession(string $sessionId): \Stripe\Checkout\Session
    {
        return $this->stripe->checkout->sessions->retrieve($sessionId);
    }

    /**
     * Handle successful payment webhook
     */
    public function handlePaymentSuccess(PaymentIntent $paymentIntent): void
    {
        $payment = Payment::where('stripe_payment_intent_id', $paymentIntent->id)->first();
        $metadata = $paymentIntent->metadata ? $paymentIntent->metadata->toArray() : [];
        $order = $payment?->order;

        // Create payment record on the fly for checkout sessions that didn't pre-create one
        if (!$payment) {
            $order = $order
                ?? (!empty($metadata['order_id']) ? Order::find($metadata['order_id']) : null)
                ?? (!empty($metadata['order_number']) ? Order::where('order_number', $metadata['order_number'])->first() : null);

            if (!$order) {
                Log::error('Payment intent succeeded but no matching order/payment found', [
                    'payment_intent_id' => $paymentIntent->id,
                    'metadata' => $metadata,
                ]);
                return;
            }

            $payment = Payment::create([
                'order_id' => $order->id,
                'stripe_payment_intent_id' => $paymentIntent->id,
                'stripe_charge_id' => $paymentIntent->latest_charge,
                'amount' => (($paymentIntent->amount_received ?? $paymentIntent->amount) ?? 0) / 100,
                'currency' => strtoupper($paymentIntent->currency ?? $order->currency),
                'status' => 'pending',
                'payment_method' => $paymentIntent->payment_method_types[0] ?? 'card',
                'payment_method_details' => [
                    'type' => $paymentIntent->payment_method_types[0] ?? 'card',
                ],
                'stripe_metadata' => $metadata,
            ]);
        }

        // Update payment
        $payment->update([
            'status' => 'paid',
            'stripe_charge_id' => $paymentIntent->latest_charge,
            'payment_method' => $paymentIntent->payment_method_types[0] ?? $payment->payment_method,
            'payment_method_details' => [
                'type' => $paymentIntent->payment_method_types[0] ?? 'card',
            ],
        ]);

        // Update order
        $order->update([
            'payment_status' => 'paid',
            'status' => 'confirmed',
            'payment_method' => 'stripe',
            'stripe_payment_intent_id' => $order->stripe_payment_intent_id ?? $paymentIntent->id,
            'paid_at' => $order->paid_at ?? now(),
        ]);

        // Trigger events
        event(new \App\Events\PaymentProcessed($payment));
        event(new \App\Events\OrderConfirmed($order));

        Log::info('Payment successful', [
            'payment_intent_id' => $paymentIntent->id,
            'order_id' => $order->id,
        ]);
    }

    /**
     * Handle failed payment webhook
     */
    public function handlePaymentFailed(PaymentIntent $paymentIntent): void
    {
        $payment = Payment::where('stripe_payment_intent_id', $paymentIntent->id)->first();

        if ($payment) {
            $payment->update([
                'status' => 'failed',
                'failure_code' => $paymentIntent->last_payment_error?->code,
                'failure_message' => $paymentIntent->last_payment_error?->message,
            ]);

            $payment->order->update([
                'payment_status' => 'failed',
            ]);
        }

        Log::warning('Payment failed', [
            'payment_intent_id' => $paymentIntent->id,
            'error' => $paymentIntent->last_payment_error?->message,
        ]);
    }

    /**
     * Process refund
     */
    public function refundPayment(Payment $payment, float $amount = null): void
    {
        $amountInCents = $amount ? (int) ($amount * 100) : null;

        $refund = $this->stripe->refunds->create([
            'payment_intent' => $payment->stripe_payment_intent_id,
            'amount' => $amountInCents,
            'reason' => 'requested_by_customer',
        ]);

        $refundedAmount = $amount ?? $payment->amount;

        $payment->update([
            'status' => $amount < $payment->amount ? 'partially_refunded' : 'refunded',
            'refunded_amount' => $payment->refunded_amount + $refundedAmount,
        ]);

        $payment->order->update([
            'payment_status' => $payment->status,
            'status' => 'refunded',
        ]);

        Log::info('Payment refunded', [
            'payment_id' => $payment->id,
            'refund_id' => $refund->id,
            'amount' => $refundedAmount,
        ]);
    }
}
