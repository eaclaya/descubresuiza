<?php

namespace App\Services;

use App\Mail\NewBookingAdminNotification;
use App\Mail\NewBookingCustomerNotification;
use App\Models\Booking;
use App\Models\Tour;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class BookingService
{
    public function __construct(
        protected EmailLogService $emailLogService,
    ) {}
    /**
     * Get user's bookings
     */
    public function getUserBookings(int $userId, array $filters = [])
    {
        $query = Booking::where('user_id', $userId)
            ->with('tour')
            ->orderBy('booking_date', 'desc');

        // Filter by status
        if (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        $perPage = $filters['per_page'] ?? 10;

        return $query->paginate($perPage);
    }

    /**
     * Get booking by booking number
     */
    public function getBooking(string $bookingNumber, int $userId)
    {
        return Booking::where('booking_number', $bookingNumber)
            ->where('user_id', $userId)
            ->with('tour')
            ->firstOrFail();
    }

    /**
     * Create a new booking
     */
    public function createBooking(array $data)
    {
        $userId = Auth::id();
        $tour = Tour::findOrFail($data['tour_id']);

        // Calculate pricing
        $pricePerPerson = $data['price_per_person'] ?? $tour->base_price;
        $participants = $data['participants'];
        $subtotal = $pricePerPerson * $participants;
        $tax = $subtotal * 0.077; // 7.7% Swiss VAT
        $total = $subtotal + $tax;

        return DB::transaction(function () use ($data, $userId, $tour, $pricePerPerson, $subtotal, $tax, $total, $participants) {
            $booking = Booking::create([
                'user_id' => $userId,
                'tour_id' => $tour->id,
                'booking_date' => $data['booking_date'],
                'participants' => $participants,
                'customer_name' => $data['customer_name'],
                'customer_email' => $data['customer_email'],
                'customer_phone' => $data['customer_phone'],
                'price_per_person' => $pricePerPerson,
                'subtotal' => $subtotal,
                'tax' => $tax,
                'total' => $total,
                'currency' => $data['currency'] ?? 'CHF',
                'special_requests' => $data['special_requests'] ?? null,
                'status' => 'pending',
                'payment_status' => 'pending',
            ]);

            $booking = $booking->fresh('tour');

            $this->notifyBookingCreated($booking);

            return $booking;
        });
    }

    /**
     * Update booking
     */
    public function updateBooking(string $bookingNumber, array $data, int $userId)
    {
        $booking = Booking::where('booking_number', $bookingNumber)
            ->where('user_id', $userId)
            ->firstOrFail();

        // Only allow updates if booking is still pending
        if ($booking->status !== 'pending') {
            throw new \Exception('Cannot update a confirmed or completed booking');
        }

        $booking->update([
            'booking_date' => $data['booking_date'] ?? $booking->booking_date,
            'participants' => $data['participants'] ?? $booking->participants,
            'special_requests' => $data['special_requests'] ?? $booking->special_requests,
        ]);

        // Recalculate pricing if participants changed
        if (isset($data['participants']) && $data['participants'] != $booking->participants) {
            $subtotal = $booking->price_per_person * $data['participants'];
            $tax = $subtotal * 0.077;
            $total = $subtotal + $tax;

            $booking->update([
                'subtotal' => $subtotal,
                'tax' => $tax,
                'total' => $total,
            ]);
        }

        return $booking->fresh('tour');
    }

    /**
     * Confirm booking
     */
    public function confirmBooking(string $bookingNumber, int $userId)
    {
        $booking = Booking::where('booking_number', $bookingNumber)
            ->where('user_id', $userId)
            ->firstOrFail();

        if ($booking->status === 'confirmed') {
            throw new \Exception('Booking is already confirmed');
        }

        if ($booking->payment_status !== 'paid') {
            throw new \Exception('Payment must be completed before confirming booking');
        }

        $booking->update([
            'status' => 'confirmed',
            'confirmed_at' => now(),
        ]);

        return $booking->fresh('tour');
    }

    /**
     * Cancel booking
     */
    public function cancelBooking(string $bookingNumber, int $userId, ?string $reason = null)
    {
        $booking = Booking::where('booking_number', $bookingNumber)
            ->where('user_id', $userId)
            ->firstOrFail();

        if ($booking->status === 'cancelled') {
            throw new \Exception('Booking is already cancelled');
        }

        if ($booking->status === 'completed') {
            throw new \Exception('Cannot cancel a completed booking');
        }

        $booking->update([
            'status' => 'cancelled',
            'cancelled_at' => now(),
            'cancellation_reason' => $reason,
        ]);

        return $booking->fresh('tour');
    }

    /**
     * Update payment status
     */
    public function updatePaymentStatus(string $bookingNumber, string $paymentStatus, ?string $paymentIntentId = null)
    {
        $booking = Booking::where('booking_number', $bookingNumber)->firstOrFail();

        $booking->update([
            'payment_status' => $paymentStatus,
            'payment_intent_id' => $paymentIntentId,
        ]);

        // Auto-confirm if payment is successful
        if ($paymentStatus === 'paid' && $booking->status === 'pending') {
            $booking->update([
                'status' => 'confirmed',
                'confirmed_at' => now(),
            ]);
        }

        return $booking->fresh('tour');
    }

    /**
     * Get booking statistics
     */
    public function getBookingStats(int $userId)
    {
        $bookings = Booking::where('user_id', $userId)->get();

        return [
            'total' => $bookings->count(),
            'confirmed' => $bookings->where('status', 'confirmed')->count(),
            'pending' => $bookings->where('status', 'pending')->count(),
            'cancelled' => $bookings->where('status', 'cancelled')->count(),
            'completed' => $bookings->where('status', 'completed')->count(),
        ];
    }

    /**
     * Notify customer and admins when a new booking is created
     */
    protected function notifyBookingCreated(Booking $booking): void
    {
        try {
            // Determine customer locale from authenticated user's profile
            $locale = Auth::user()?->profile?->language_preference ?? 'es';

            // Send customer notification
            $this->emailLogService->send(
                recipientEmail: $booking->customer_email,
                mailable: new NewBookingCustomerNotification($booking, $locale),
                recipientName: $booking->customer_name,
                relatedType: 'Booking',
                relatedId: $booking->id,
                relatedReference: $booking->booking_number,
                locale: $locale,
            );

            // Send admin notifications
            $adminUsers = User::whereHas('roles', function ($query) {
                $query->where('role', 'admin');
            })->get();

            if ($adminUsers->isEmpty()) {
                Log::warning('No admin users found for new booking notification', [
                    'booking_number' => $booking->booking_number,
                ]);
                return;
            }

            foreach ($adminUsers as $admin) {
                $this->emailLogService->send(
                    recipientEmail: $admin->email,
                    mailable: new NewBookingAdminNotification($booking),
                    recipientName: $admin->name,
                    relatedType: 'Booking',
                    relatedId: $booking->id,
                    relatedReference: $booking->booking_number,
                );
            }
        } catch (\Exception $e) {
            Log::error('Failed to send booking notifications', [
                'booking_number' => $booking->booking_number,
                'error' => $e->getMessage(),
            ]);
        }
    }
}
