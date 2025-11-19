<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\StripeService;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function __construct(
        protected StripeService $stripeService
    ) {
        // Middleware is applied in routes/api.php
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
