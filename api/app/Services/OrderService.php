<?php

namespace App\Services;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use App\Mail\OrderApprovedMail;
use App\Mail\NewOrderAdminNotification;
use App\Mail\NewOrderCustomerNotification;
use App\Mail\PaymentReceivedAdminNotification;
use App\Services\EmailLogService;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Stripe\Stripe;
use Stripe\Checkout\Session as StripeSession;

class OrderService
{
    public function __construct(
        protected EmailLogService $emailLogService,
    ) {}

    /**
     * Create a new order with items
     */
    /**
     * Only 'es' and 'en' are supported. Region tags are stripped first, because the
     * frontend forwards whatever i18next detected and that can be 'en-US' or 'es-ES';
     * anything still unrecognised falls back to Spanish.
     */
    protected function normalizeLocale(?string $locale): string
    {
        $language = strtolower(trim(explode('-', (string) $locale)[0]));

        return in_array($language, ['es', 'en'], true) ? $language : 'es';
    }

    public function createOrder(array $data, string $locale = 'es'): Order
    {
        $locale = $this->normalizeLocale($locale);

        return DB::transaction(function () use ($data, $locale) {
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
                'locale' => $locale,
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

            // Auto-generate a Stripe checkout session when the selected plan allows direct payment.
            // The order stays 'pending' until the payment webhook confirms it, so an abandoned
            // checkout is never shown as approved.
            if ($requiresDirectPayment && $this->isStripeConfigured()) {
                $paymentLink = $this->createStripePaymentLink($order);

                $order->update([
                    'stripe_payment_link' => $paymentLink->url,
                    'stripe_payment_intent_id' => $paymentLink->id,
                    'payment_link_sent_at' => now(),
                ]);
            }

            $this->notifyOrderCreated($order, $locale);

            return $order;
        });
    }

    /**
     * Create a guest order (no user_id)
     */
    public function createGuestOrder(array $data, string $locale = 'es'): Order
    {
        $locale = $this->normalizeLocale($locale);

        return DB::transaction(function () use ($data, $locale) {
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
                'locale' => $locale,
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

            // Auto-generate Stripe checkout for direct payment plans. The order stays
            // 'pending' until the payment webhook confirms it.
            if ($requiresDirectPayment && $this->isStripeConfigured()) {
                $paymentLink = $this->createStripePaymentLink($order);

                $order->update([
                    'stripe_payment_link' => $paymentLink->url,
                    'stripe_payment_intent_id' => $paymentLink->id,
                    'payment_link_sent_at' => now(),
                ]);
            }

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
     * Approve order and send payment link
     */
    public function approveOrder(Order $order, int $approvedById): Order
    {
        if (!$order->canBeApproved()) {
            throw new \Exception('Order cannot be approved. Current status: ' . $order->status);
        }

        if (!$this->isStripeConfigured()) {
            throw new \Exception('Cannot approve order: Stripe configuration is missing on the server.');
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
            $this->emailLogService->send(
                recipientEmail: $order->customer_email,
                mailable: new OrderApprovedMail($order, $order->locale ?? 'es'),
                recipientName: $order->customer_name,
                relatedType: 'Order',
                relatedId: $order->id,
                relatedReference: $order->order_number,
            );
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
     * Mark order as paid. Called both by the Stripe webhook and by the success-page
     * confirmation, so it must be idempotent — whichever arrives first wins and the
     * second is a no-op rather than a duplicate admin notification.
     */
    public function markAsPaid(Order $order, string $paymentIntentId): Order
    {
        if ($order->isPaid()) {
            return $order;
        }

        $attributes = [
            'payment_status' => 'paid',
            'payment_method' => 'stripe',
            'stripe_payment_intent_id' => $paymentIntentId,
            'paid_at' => now(),
        ];

        // Instant-book orders are created pending; a collected payment approves them.
        // approved_by stays null to distinguish this from a manual admin approval.
        if ($order->status === 'pending') {
            $attributes['status'] = 'approved';
            $attributes['approved_at'] = now();
        }

        $order->update($attributes);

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
            Log::info('Admin payment notifications disabled by configuration', [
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
                Log::warning('No admin users found for payment notification', [
                    'order_number' => $order->order_number,
                ]);
                return;
            }

            // Send email to each admin
            foreach ($adminUsers as $admin) {
                $this->emailLogService->send(
                    recipientEmail: $admin->email,
                    mailable: new PaymentReceivedAdminNotification($order),
                    recipientName: $admin->name ?? 'Admin',
                    relatedType: 'Order',
                    relatedId: $order->id,
                    relatedReference: $order->order_number,
                );
            }

            Log::info('Admin payment notifications sent', [
                'order_number' => $order->order_number,
                'admin_count' => $adminUsers->count(),
                'admin_emails' => $adminUsers->pluck('email')->toArray(),
            ]);
        } catch (\Exception $e) {
            Log::error('Failed to send admin payment notifications', [
                'order_number' => $order->order_number,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            // Don't throw - we don't want to fail the payment processing
        }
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

            // Send admin notifications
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
                    recipientName: $admin->name ?? 'Admin',
                    relatedType: 'Order',
                    relatedId: $order->id,
                    relatedReference: $order->order_number,
                );
            }

            Log::info('Admin new order notifications sent', [
                'order_number' => $order->order_number,
                'admin_count' => $adminUsers->count(),
            ]);
        } catch (\Exception $e) {
            Log::error('Failed to send admin new order notifications', [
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
        // Mirror the fallback chain in TourPricingResource so the amount we charge always
        // matches the price the customer was quoted on the tour page.
        $adultPrice = $pricingPlan?->adult_price ?? $pricingPlan?->regular_price ?? $tour->base_price;
        $childPrice = $pricingPlan?->child_price ?? $pricingPlan?->discount_price ?? $adultPrice;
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
        // Approved orders have a link from the approval step; instant-book orders have
        // one from creation and are still pending. Either may be resent while unpaid.
        if (!$order->isApproved() && !$order->isAwaitingDirectPayment()) {
            throw new \Exception('Order must be approved to resend payment link');
        }

        if ($order->isPaid()) {
            throw new \Exception('Order is already paid');
        }

        if (!$this->isStripeConfigured()) {
            throw new \Exception('Cannot resend payment link: Stripe configuration is missing on the server.');
        }

        // Create new payment link
        $paymentLink = $this->createStripePaymentLink($order);

        $order->update([
            'stripe_payment_link' => $paymentLink->url,
            'stripe_payment_intent_id' => $paymentLink->id,
            'payment_link_sent_at' => now(),
        ]);

        // Resend email
        $this->emailLogService->send(
            recipientEmail: $order->customer_email,
            mailable: new OrderApprovedMail($order, $order->locale ?? 'es'),
            recipientName: $order->customer_name,
            relatedType: 'Order',
            relatedId: $order->id,
            relatedReference: $order->order_number,
        );

        return $order->fresh();
    }

    /**
     * Check if Stripe is configured and available
     */
    protected function isStripeConfigured(): bool
    {
        return !empty(config('services.stripe.secret_key')) && !empty(config('services.stripe.key'));
    }
}
