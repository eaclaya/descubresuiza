<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use App\Mail\OrderApprovedMail;
use App\Mail\NewOrderAdminNotification;
use App\Mail\NewOrderCustomerNotification;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class OrderService
{
    public function __construct(
        protected EmailLogService $emailLogService,
    ) {}
    /**
     * Create a new order with items
     */
    public function createOrder(array $data, string $locale = 'es'): Order
    {
        return DB::transaction(function () use ($data, $locale) {
            $order = Order::create([
                'user_id' => auth()->id(),
                'customer_name' => $data['customer_name'],
                'customer_email' => $data['customer_email'],
                'customer_phone' => $data['customer_phone'] ?? null,
                'notes' => $data['notes'] ?? null,
                'currency' => 'CHF',
            ]);

            foreach ($data['items'] as $itemData) {
                $tour = \App\Models\Tour::findOrFail($itemData['tour_id']);

                $adults = max((int)($itemData['adults'] ?? $itemData['participants'] ?? 1), 1);
                $children = max((int)($itemData['children'] ?? 0), 0);
                $participants = $adults + $children;

                OrderItem::create([
                    'order_id' => $order->id,
                    'tour_id' => $tour->id,
                    'plan_type' => $itemData['plan_type'] ?? 'group',
                    'quantity' => 1,
                    'tour_date' => $itemData['tour_date'],
                    'participants' => $participants,
                    'adults' => $adults,
                    'children' => $children,
                    'participant_details' => $itemData['participant_details'] ?? [],
                    'special_requests' => $itemData['special_requests'] ?? null,
                ]);
            }

            $order = $order->load('items.tour');

            $this->notifyOrderCreated($order, $locale);

            return $order;
        });
    }

    /**
     * Create a guest order (no user_id)
     */
    public function createGuestOrder(array $data, string $locale = 'es'): Order
    {
        return DB::transaction(function () use ($data, $locale) {
            $order = Order::create([
                'user_id' => null,
                'customer_name' => $data['customer_name'],
                'customer_email' => $data['customer_email'],
                'customer_phone' => $data['customer_phone'] ?? null,
                'notes' => $data['notes'] ?? null,
                'currency' => 'CHF',
            ]);

            foreach ($data['items'] as $itemData) {
                $tour = \App\Models\Tour::findOrFail($itemData['tour_id']);

                $adults = max((int)($itemData['adults'] ?? $itemData['participants'] ?? 1), 1);
                $children = max((int)($itemData['children'] ?? 0), 0);
                $participants = $adults + $children;

                OrderItem::create([
                    'order_id' => $order->id,
                    'tour_id' => $tour->id,
                    'plan_type' => $itemData['plan_type'] ?? 'group',
                    'quantity' => 1,
                    'tour_date' => $itemData['tour_date'],
                    'participants' => $participants,
                    'adults' => $adults,
                    'children' => $children,
                    'participant_details' => $itemData['participant_details'] ?? [],
                    'special_requests' => $itemData['special_requests'] ?? null,
                ]);
            }

            $order = $order->load('items.tour');

            $this->notifyOrderCreated($order, $locale);

            return $order;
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
            ->with([
                'items.tour:id,title,slug,short_description,featured_image_url',
                'items' => function($query) {
                    $query->orderBy('tour_date', 'asc');
                }
            ])
            ->orderBy('created_at', 'desc')
            ->paginate(15);
    }

    /**
     * Approve order
     */
    public function approveOrder(Order $order, int $approvedById): Order
    {
        if (!$order->canBeApproved()) {
            throw new \Exception('Order cannot be approved. Current status: ' . $order->status);
        }

        $order->update([
            'status' => 'approved',
            'approved_at' => now(),
            'approved_by' => $approvedById,
        ]);

        $this->emailLogService->send(
            recipientEmail: $order->customer_email,
            mailable: new OrderApprovedMail($order),
            recipientName: $order->customer_name,
            relatedType: 'Order',
            relatedId: $order->id,
            relatedReference: $order->order_number,
        );

        return $order->fresh();
    }

    /**
     * Deny order
     */
    public function denyOrder(Order $order, int $deniedById, ?string $reason = null): Order
    {
        if (!$order->canBeDenied()) {
            throw new \Exception('Order cannot be denied. Current status: ' . $order->status);
        }

        $order->update([
            'status' => 'denied',
            'denied_at' => now(),
            'denied_by' => $deniedById,
            'denial_reason' => $reason,
        ]);

        return $order->fresh();
    }

    /**
     * Notify customer and admins when a new order is created
     */
    protected function notifyOrderCreated(Order $order, string $locale = 'es'): void
    {
        try {
            // Send customer notification in their preferred language
            $this->emailLogService->send(
                recipientEmail: $order->customer_email,
                mailable: new NewOrderCustomerNotification($order, $locale),
                recipientName: $order->customer_name,
                relatedType: 'Order',
                relatedId: $order->id,
                relatedReference: $order->order_number,
                locale: $locale,
            );

            // Send admin notifications (always in Spanish)
            $adminUsers = User::whereHas('roles', function ($query) {
                $query->where('role', 'admin');
            })->get();

            if ($adminUsers->isEmpty()) {
                Log::warning('No admin users found for new order notification', [
                    'order_number' => $order->order_number,
                ]);
                return;
            }

            foreach ($adminUsers as $admin) {
                $this->emailLogService->send(
                    recipientEmail: $admin->email,
                    mailable: new NewOrderAdminNotification($order),
                    recipientName: $admin->name,
                    relatedType: 'Order',
                    relatedId: $order->id,
                    relatedReference: $order->order_number,
                );
            }
        } catch (\Exception $e) {
            Log::error('Failed to send order notifications', [
                'order_number' => $order->order_number,
                'error' => $e->getMessage(),
            ]);
        }
    }
}
