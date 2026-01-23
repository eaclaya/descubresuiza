<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use App\Mail\OrderApprovedMail;
use App\Mail\NewOrderAdminNotification;
use App\Mail\PaymentReceivedAdminNotification;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Stripe\Stripe;
use Stripe\Checkout\Session as StripeSession;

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
            $requiresDirectPayment = false;

            // Create order items
            foreach ($data['items'] as $itemData) {
                $tour = \App\Models\Tour::with('pricing')->findOrFail($itemData['tour_id']);
                $planType = $itemData['plan_type'] ?? 'group';

                $pricingPlan = $this->resolvePricingPlan($tour->pricing, $planType);
                $requiresDirectPayment = $requiresDirectPayment || (bool)($pricingPlan?->allow_direct_payment);

                $adults = max((int)($itemData['adults'] ?? $itemData['participants'] ?? 1), 1);
                $children = max((int)($itemData['children'] ?? 0), 0);
                $participants = $adults + $children;

                // Calculate pricing based on mode (per_person or manual)
                $pricing = $this->calculateItemPricing($pricingPlan, $tour, $adults, $children);
                $itemSubtotal = $pricing['subtotal'];
                $adultPrice = $pricing['adult_price'];
                $childPrice = $pricing['child_price'];

                OrderItem::create([
                    'order_id' => $order->id,
                    'tour_id' => $tour->id,
                    'plan_type' => $planType,
                    'quantity' => 1,
                    'unit_price' => $adultPrice,
                    'adult_unit_price' => $adultPrice,
                    'child_unit_price' => $childPrice,
                    'subtotal' => $itemSubtotal,
                    'tour_date' => $itemData['tour_date'],
                    'participants' => $participants,
                    'adults' => $adults,
                    'children' => $children,
                    'participant_details' => $itemData['participant_details'] ?? [],
                    'pricing_breakdown' => [
                        'plan_type' => $planType,
                        'pricing_mode' => $pricing['pricing_mode'],
                        'adult_price' => $adultPrice,
                        'child_price' => $childPrice,
                        'adults' => $adults,
                        'children' => $children,
                        'manual_price' => $pricing['manual_price'],
                    ],
                    'special_requests' => $itemData['special_requests'] ?? null,
                ]);

                $subtotal += $itemSubtotal;
            }

            // No tax collection for now
            $tax = 0;
            $total = $subtotal;

            // Update order totals
            $order->update([
                'subtotal' => $subtotal,
                'tax' => $tax,
                'total' => $total,
            ]);

            $order = $order->load('items.tour');

            // Auto-generate a Stripe checkout session when the selected plan allows direct payment
            if ($requiresDirectPayment) {
                $paymentLink = $this->createStripePaymentLink($order);

                $order->update([
                    'status' => 'approved',
                    'stripe_payment_link' => $paymentLink->url,
                    'stripe_payment_intent_id' => $paymentLink->id,
                    'payment_link_sent_at' => now(),
                ]);
            }

            $this->notifyAdminsOfNewOrder($order);

            return $order;
        });
    }

    /**
     * Create a guest order (no user_id)
     */
    public function createGuestOrder(array $data): Order
    {
        return DB::transaction(function () use ($data) {
            // Create order without user_id
            $order = Order::create([
                'user_id' => null,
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
            $requiresDirectPayment = false;

            // Create order items
            foreach ($data['items'] as $itemData) {
                $tour = \App\Models\Tour::with('pricing')->findOrFail($itemData['tour_id']);
                $planType = $itemData['plan_type'] ?? 'group';

                $pricingPlan = $this->resolvePricingPlan($tour->pricing, $planType);
                $requiresDirectPayment = $requiresDirectPayment || (bool)($pricingPlan?->allow_direct_payment);

                $adults = max((int)($itemData['adults'] ?? $itemData['participants'] ?? 1), 1);
                $children = max((int)($itemData['children'] ?? 0), 0);
                $participants = $adults + $children;

                // Calculate pricing based on mode (per_person or manual)
                $pricing = $this->calculateItemPricing($pricingPlan, $tour, $adults, $children);
                $itemSubtotal = $pricing['subtotal'];
                $adultPrice = $pricing['adult_price'];
                $childPrice = $pricing['child_price'];

                OrderItem::create([
                    'order_id' => $order->id,
                    'tour_id' => $tour->id,
                    'plan_type' => $planType,
                    'quantity' => 1,
                    'unit_price' => $adultPrice,
                    'adult_unit_price' => $adultPrice,
                    'child_unit_price' => $childPrice,
                    'subtotal' => $itemSubtotal,
                    'tour_date' => $itemData['tour_date'],
                    'participants' => $participants,
                    'adults' => $adults,
                    'children' => $children,
                    'participant_details' => $itemData['participant_details'] ?? [],
                    'pricing_breakdown' => [
                        'plan_type' => $planType,
                        'pricing_mode' => $pricing['pricing_mode'],
                        'adult_price' => $adultPrice,
                        'child_price' => $childPrice,
                        'adults' => $adults,
                        'children' => $children,
                        'manual_price' => $pricing['manual_price'],
                    ],
                    'special_requests' => $itemData['special_requests'] ?? null,
                ]);

                $subtotal += $itemSubtotal;
            }

            $tax = 0;
            $total = $subtotal;

            $order->update([
                'subtotal' => $subtotal,
                'tax' => $tax,
                'total' => $total,
            ]);

            $order = $order->load('items.tour');

            // Auto-generate Stripe checkout for direct payment plans
            if ($requiresDirectPayment) {
                $paymentLink = $this->createStripePaymentLink($order);

                $order->update([
                    'status' => 'approved',
                    'stripe_payment_link' => $paymentLink->url,
                    'stripe_payment_intent_id' => $paymentLink->id,
                    'payment_link_sent_at' => now(),
                ]);
            }

            $this->notifyAdminsOfNewOrder($order);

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
     * Approve order and send payment link
     */
    public function approveOrder(Order $order, int $approvedById): Order
    {
        if (!$order->canBeApproved()) {
            throw new \Exception('Order cannot be approved. Current status: ' . $order->status);
        }

        DB::transaction(function () use ($order, $approvedById) {
            // Create Stripe payment link
            $paymentLink = $this->createStripePaymentLink($order);

            // Update order
            $order->update([
                'status' => 'approved',
                'approved_at' => now(),
                'approved_by' => $approvedById,
                'stripe_payment_link' => $paymentLink->url,
                'stripe_payment_intent_id' => $paymentLink->id,
                'payment_link_sent_at' => now(),
            ]);

            // Send email notification
            Mail::to($order->customer_email)->send(new OrderApprovedMail($order));
        });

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

        // TODO: Send denial email notification to customer

        return $order->fresh();
    }

    /**
     * Create Stripe payment link
     */
    protected function createStripePaymentLink(Order $order): \Stripe\Checkout\Session
    {
        Stripe::setApiKey(config('services.stripe.secret_key'));

        // Build line items from order items
        $lineItems = [];
        foreach ($order->items as $item) {
            $lineItems[] = [
                'price_data' => [
                    'currency' => strtolower($order->currency),
                    'product_data' => [
                        'name' => $item->tour->title,
                        'description' => "Tour Date: {$item->tour_date->format('Y-m-d')}, Participants: {$item->participants}",
                    ],
                    'unit_amount' => (int)($item->subtotal * 100), // Convert to cents
                ],
                'quantity' => 1,
            ];
        }

        // Create Stripe Checkout Session
        $session = StripeSession::create([
            'payment_method_types' => ['card'],
            'line_items' => $lineItems,
            'mode' => 'payment',
            'success_url' => config('app.frontend_url') . '/orders/' . $order->order_number . '/payment-success?session_id={CHECKOUT_SESSION_ID}',
            'cancel_url' => config('app.frontend_url') . '/orders/' . $order->order_number . '/payment-cancelled',
            'client_reference_id' => $order->order_number,
            'customer_email' => $order->customer_email,
            'expires_at' => now()->addHours(24)->timestamp,
            'metadata' => [
                'order_number' => $order->order_number,
                'order_id' => $order->id,
            ],
            'payment_intent_data' => [
                'metadata' => [
                    'order_number' => $order->order_number,
                    'order_id' => $order->id,
                    'customer_email' => $order->customer_email,
                ],
                'description' => "Order #{$order->order_number} - {$order->customer_name}",
            ],
        ]);

        return $session;
    }

    /**
     * Mark order as paid (called by webhook)
     */
    public function markAsPaid(Order $order, string $paymentIntentId): Order
    {
        $order->update([
            'payment_status' => 'paid',
            'payment_method' => 'stripe',
            'stripe_payment_intent_id' => $paymentIntentId,
            'paid_at' => now(),
        ]);

        // Load order relationships for email
        $order->load('items.tour');

        // Send admin notifications to all users with admin role
        $this->notifyAdminsOfPayment($order);

        return $order->fresh();
    }

    /**
     * Send payment notification to all admin users
     */
    protected function notifyAdminsOfPayment(Order $order): void
    {
        // Check if admin notifications are enabled
        if (!config('notifications.admin_payment_notifications.enabled', true)) {
            \Illuminate\Support\Facades\Log::info('Admin payment notifications disabled by configuration', [
                'order_number' => $order->order_number,
            ]);
            return;
        }

        try {
            // Get all users with admin role
            $adminUsers = User::whereHas('roles', function ($query) {
                $query->where('role', 'admin');
            })->get();

            if ($adminUsers->isEmpty()) {
                \Illuminate\Support\Facades\Log::warning('No admin users found for payment notification', [
                    'order_number' => $order->order_number,
                ]);
                return;
            }

            // Send email to each admin
            foreach ($adminUsers as $admin) {
                Mail::to($admin->email)->send(new PaymentReceivedAdminNotification($order));
            }

            \Illuminate\Support\Facades\Log::info('Admin payment notifications sent', [
                'order_number' => $order->order_number,
                'admin_count' => $adminUsers->count(),
                'admin_emails' => $adminUsers->pluck('email')->toArray(),
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Failed to send admin payment notifications', [
                'order_number' => $order->order_number,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            // Don't throw - we don't want to fail the payment processing
        }
    }

    /**
     * Notify admins when a new order is created
     */
    protected function notifyAdminsOfNewOrder(Order $order): void
    {
        try {
            $adminUsers = User::whereHas('roles', function ($query) {
                $query->where('role', 'admin');
            })->get();

            if ($adminUsers->isEmpty()) {
                \Illuminate\Support\Facades\Log::warning('No admin users found for new order notification', [
                    'order_number' => $order->order_number,
                ]);
                return;
            }

            foreach ($adminUsers as $admin) {
                Mail::to($admin->email)->send(new NewOrderAdminNotification($order));
            }

            \Illuminate\Support\Facades\Log::info('Admin new order notifications sent', [
                'order_number' => $order->order_number,
                'admin_count' => $adminUsers->count(),
                'admin_emails' => $adminUsers->pluck('email')->toArray(),
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Failed to send admin new order notifications', [
                'order_number' => $order->order_number,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
        }
    }

    /**
     * Determine the pricing plan for a tour and plan type
     */
    protected function resolvePricingPlan(\Illuminate\Support\Collection $pricing, string $planType)
    {
        if ($pricing->isEmpty()) {
            return null;
        }

        return $pricing->firstWhere('plan_type', $planType) ?? $pricing->first();
    }

    /**
     * Calculate pricing for an order item based on the pricing plan
     *
     * @param \App\Models\TourPricing|null $pricingPlan
     * @param \App\Models\Tour $tour
     * @param int $adults
     * @param int $children
     * @return array{subtotal: float, adult_price: float, child_price: float, pricing_mode: string, manual_price: float|null}
     */
    protected function calculateItemPricing(
        ?\App\Models\TourPricing $pricingPlan,
        \App\Models\Tour $tour,
        int $adults,
        int $children
    ): array {
        $totalParticipants = $adults + $children;
        $pricingMode = $pricingPlan?->pricing_mode ?? 'per_person';

        // Manual pricing mode: use fixed prices by group size
        if ($pricingMode === 'manual' && $pricingPlan) {
            $manualPrice = $pricingPlan->getManualPriceForGroupSize($totalParticipants);

            if ($manualPrice !== null) {
                // For manual pricing, we store the total as subtotal
                // adult_price and child_price represent the effective per-person breakdown
                $perPersonPrice = $totalParticipants > 0 ? $manualPrice / $totalParticipants : 0;

                return [
                    'subtotal' => $manualPrice,
                    'adult_price' => $perPersonPrice,
                    'child_price' => $perPersonPrice,
                    'pricing_mode' => 'manual',
                    'manual_price' => $manualPrice,
                ];
            }
            // Fallback to per-person if manual price not defined for this group size
        }

        // Per-person pricing (default): calculate based on adult and child counts
        $adultPrice = $pricingPlan?->adult_price ?? $pricingPlan?->regular_price ?? $tour->base_price;
        $childPrice = $pricingPlan?->child_price ?? $adultPrice;
        $subtotal = ($adultPrice * $adults) + ($childPrice * $children);

        return [
            'subtotal' => $subtotal,
            'adult_price' => $adultPrice,
            'child_price' => $childPrice,
            'pricing_mode' => 'per_person',
            'manual_price' => null,
        ];
    }

    /**
     * Resend payment link
     */
    public function resendPaymentLink(Order $order): Order
    {
        if (!$order->isApproved()) {
            throw new \Exception('Order must be approved to resend payment link');
        }

        if ($order->isPaid()) {
            throw new \Exception('Order is already paid');
        }

        // Create new payment link
        $paymentLink = $this->createStripePaymentLink($order);

        $order->update([
            'stripe_payment_link' => $paymentLink->url,
            'stripe_payment_intent_id' => $paymentLink->id,
            'payment_link_sent_at' => now(),
        ]);

        // Resend email
        Mail::to($order->customer_email)->send(new OrderApprovedMail($order));

        return $order->fresh();
    }
}
