<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\CreateOrderRequest;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use App\Services\OrderService;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function __construct(
        protected OrderService $orderService
    ) {
        // Middleware is applied in routes/api.php
    }

    /**
     * List user's orders
     */
    public function index(Request $request)
    {
        $orders = $this->orderService->getUserOrders(auth()->id());

        return OrderResource::collection($orders);
    }

    /**
     * Create new order
     */
    public function store(CreateOrderRequest $request)
    {
        $locale = $request->query('lang', 'es');
        $order = $this->orderService->createOrder($request->validated(), $locale);

        return new OrderResource($order);
    }

    /**
     * Get single order
     */
    public function show(string $orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)
            ->where('user_id', auth()->id())
            ->with(['items.tour'])
            ->firstOrFail();

        return new OrderResource($order);
    }

    /**
     * Guest checkout - create order without authentication
     */
    public function guestStore(CreateOrderRequest $request)
    {
        $locale = $request->query('lang', 'es');
        $order = $this->orderService->createGuestOrder($request->validated(), $locale);

        return new OrderResource($order);
    }

    /**
     * Guest order lookup by order number and email
     */
    public function guestShow(Request $request, string $orderNumber)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        $order = Order::where('order_number', $orderNumber)
            ->where('customer_email', $request->email)
            ->whereNull('user_id')
            ->with(['items.tour'])
            ->firstOrFail();

        return new OrderResource($order);
    }

    /**
     * Cancel order
     */
    public function cancel(string $orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)
            ->where('user_id', auth()->id())
            ->firstOrFail();

        $order = $this->orderService->cancelOrder($order);

        return new OrderResource($order);
    }

    /**
     * Approve order (Admin only)
     */
    public function approve(string $orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)->firstOrFail();

        try {
            $order = $this->orderService->approveOrder($order, auth()->id());

            return response()->json([
                'message' => 'Order approved successfully',
                'data' => new OrderResource($order)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Deny order (Admin only)
     */
    public function deny(Request $request, string $orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)->firstOrFail();

        $request->validate([
            'reason' => 'nullable|string|max:1000',
        ]);

        try {
            $order = $this->orderService->denyOrder(
                $order,
                auth()->id(),
                $request->input('reason')
            );

            return response()->json([
                'message' => 'Order denied successfully',
                'data' => new OrderResource($order)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Resend payment link for approved order (Admin only)
     */
    public function resendPaymentLink(string $orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)->firstOrFail();

        try {
            $order = $this->orderService->resendPaymentLink($order);

            return response()->json([
                'message' => 'Payment link resent successfully',
                'data' => new OrderResource($order)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }
}
