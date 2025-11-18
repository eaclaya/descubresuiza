<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Support\Facades\DB;

class OrderService
{
    /**
     * Create a new order with items
     */
    public function createOrder(array $data): Order
    {
        return DB::transaction(function () use ($data) {
            // Create order
            $order = Order::create([
                'user_id' => auth()->id(),
                'customer_name' => $data['customer_name'],
                'customer_email' => $data['customer_email'],
                'customer_phone' => $data['customer_phone'] ?? null,
                'notes' => $data['notes'] ?? null,
                'subtotal' => 0,
                'tax' => 0,
                'total' => 0,
                'currency' => 'CHF',
            ]);

            $subtotal = 0;

            // Create order items
            foreach ($data['items'] as $itemData) {
                $tour = \App\Models\Tour::findOrFail($itemData['tour_id']);
                $itemSubtotal = $tour->base_price * $itemData['participants'];

                OrderItem::create([
                    'order_id' => $order->id,
                    'tour_id' => $tour->id,
                    'quantity' => 1,
                    'unit_price' => $tour->base_price,
                    'subtotal' => $itemSubtotal,
                    'tour_date' => $itemData['tour_date'],
                    'participants' => $itemData['participants'],
                    'participant_details' => $itemData['participant_details'] ?? [],
                    'special_requests' => $itemData['special_requests'] ?? null,
                ]);

                $subtotal += $itemSubtotal;
            }

            // Calculate tax (7.7% Swiss VAT)
            $tax = $subtotal * 0.077;
            $total = $subtotal + $tax;

            // Update order totals
            $order->update([
                'subtotal' => $subtotal,
                'tax' => $tax,
                'total' => $total,
            ]);

            return $order->load('items.tour');
        });
    }

    /**
     * Cancel an order
     */
    public function cancelOrder(Order $order): Order
    {
        $order->update(['status' => 'cancelled']);

        return $order;
    }

    /**
     * Get user's orders
     */
    public function getUserOrders(int $userId)
    {
        return Order::where('user_id', $userId)
            ->with(['items.tour'])
            ->orderBy('created_at', 'desc')
            ->paginate(15);
    }
}
