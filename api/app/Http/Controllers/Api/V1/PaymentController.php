<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use App\Services\OrderService;
use App\Services\StripeService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
    public function __construct(
        protected StripeService $stripeService,
        protected OrderService $orderService
    ) {
        // Middleware is applied in routes/api.php
    }

    /**
     * Confirm a Checkout Session from the success page.
     *
     * The webhook is the source of truth, but it is asynchronous and unreachable in
     * local development. This lets the customer's return trip settle the order too:
     * we ask Stripe directly whether the session was paid, so nothing here is taken
     * on trust from the client beyond the session id itself.
     */
    public function confirmCheckoutSession(Request $request, string $orderNumber)
    {
        $request->validate([
            'session_id' => 'required|string',
        ]);

        $order = Order::where('order_number', $orderNumber)->firstOrFail();

        if ($order->isPaid()) {
            return new OrderResource($order->load('items.tour'));
        }

        try {
            $session = $this->stripeService->retrieveCheckoutSession($request->input('session_id'));
        } catch (\Throwable $e) {
            Log::warning('Could not retrieve Stripe checkout session for confirmation', [
                'order_number' => $orderNumber,
                'error' => $e->getMessage(),
            ]);

            return response()->json(['message' => 'Could not verify the payment session.'], 422);
        }

        // The session must belong to this order, otherwise anyone holding any session
        // id could mark an unrelated order as paid.
        $sessionOrderNumber = $session->metadata->order_number ?? $session->client_reference_id;

        if ($sessionOrderNumber !== $order->order_number) {
            Log::warning('Checkout session does not belong to the requested order', [
                'order_number' => $orderNumber,
                'session_order_number' => $sessionOrderNumber,
            ]);

            return response()->json(['message' => 'This payment session does not belong to the order.'], 403);
        }

        // Only Stripe decides whether money actually changed hands.
        if ($session->payment_status === 'paid') {
            $this->orderService->markAsPaid($order, $session->payment_intent);
        }

        return new OrderResource($order->fresh()->load('items.tour'));
    }

    /**
     * Create payment intent
     */
    public function createIntent(Request $request)
    {
        $request->validate([
            'order_id' => 'required|exists:orders,id',
        ]);

        $order = Order::where('id', $request->order_id)
            ->where('user_id', auth()->id())
            ->firstOrFail();

        $paymentIntent = $this->stripeService->createPaymentIntent($order);

        return response()->json([
            'client_secret' => $paymentIntent->client_secret,
            'payment_intent_id' => $paymentIntent->id,
            'amount' => $order->total,
            'currency' => strtolower($order->currency),
            'publishable_key' => config('services.stripe.publishable_key'),
        ]);
    }
}
