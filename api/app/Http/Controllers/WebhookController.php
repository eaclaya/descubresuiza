<?php

namespace App\Http\Controllers;

use App\Services\StripeService;
use Illuminate\Http\Request;
use Stripe\Webhook;
use Stripe\Exception\SignatureVerificationException;
use Illuminate\Support\Facades\Log;

class WebhookController extends Controller
{
    public function __construct(
        protected StripeService $stripeService,
        protected \App\Services\OrderService $orderService
    ) {}

    public function stripe(Request $request)
    {
        $payload = $request->getContent();
        $sigHeader = $request->header('Stripe-Signature');
        $webhookSecret = config('services.stripe.webhook_secret');

        try {
            $event = Webhook::constructEvent(
                $payload,
                $sigHeader,
                $webhookSecret
            );
        } catch (SignatureVerificationException $e) {
            Log::error('Stripe webhook signature verification failed', [
                'error' => $e->getMessage()
            ]);
            return response()->json(['error' => 'Invalid signature'], 400);
        }

        // Handle the event
        switch ($event->type) {
            case 'checkout.session.completed':
                $this->handleCheckoutSessionCompleted($event->data->object);
                break;

            case 'payment_intent.succeeded':
                $this->stripeService->handlePaymentSuccess($event->data->object);
                break;

            case 'payment_intent.payment_failed':
                $this->stripeService->handlePaymentFailed($event->data->object);
                break;

            case 'charge.refunded':
                Log::info('Charge refunded', ['charge_id' => $event->data->object->id]);
                break;

            default:
                Log::info('Unhandled Stripe webhook event', ['type' => $event->type]);
        }

        return response()->json(['status' => 'success']);
    }

    /**
     * Handle Stripe Checkout Session completed
     */
    protected function handleCheckoutSessionCompleted($session): void
    {
        try {
            $orderNumber = $session->metadata->order_number ?? $session->client_reference_id;

            if (!$orderNumber) {
                Log::error('Checkout session completed but no order reference found', [
                    'session_id' => $session->id
                ]);
                return;
            }

            $order = \App\Models\Order::where('order_number', $orderNumber)->first();

            if (!$order) {
                Log::error('Order not found for checkout session', [
                    'order_number' => $orderNumber,
                    'session_id' => $session->id
                ]);
                return;
            }

            // Mark order as paid
            $this->orderService->markAsPaid($order, $session->payment_intent);

            Log::info('Order marked as paid from checkout session', [
                'order_number' => $orderNumber,
                'session_id' => $session->id,
                'payment_intent' => $session->payment_intent
            ]);
        } catch (\Exception $e) {
            Log::error('Error handling checkout session completed', [
                'error' => $e->getMessage(),
                'session_id' => $session->id
            ]);
        }
    }
}
