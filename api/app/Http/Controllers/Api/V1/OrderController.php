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
        $order = $this->orderService->createOrder($request->validated());

        return new OrderResource($order);
    }

    /**
     * Get single order
     */
    public function show(string $orderNumber)
    {
        $order = Order::where('order_number', $orderNumber)
            ->where('user_id', auth()->id())
            ->with(['items.tour', 'payments'])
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
}
