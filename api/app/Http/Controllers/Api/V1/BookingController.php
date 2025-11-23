<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Services\BookingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BookingController extends Controller
{
    public function __construct(
        protected BookingService $bookingService
    ) {}

    /**
     * Get user's bookings
     */
    public function index(Request $request)
    {
        $filters = $request->only(['status', 'per_page']);
        $bookings = $this->bookingService->getUserBookings($request->user()->id, $filters);

        return BookingResource::collection($bookings);
    }

    /**
     * Get booking by booking number
     */
    public function show(Request $request, string $bookingNumber)
    {
        try {
            $booking = $this->bookingService->getBooking($bookingNumber, $request->user()->id);
            return new BookingResource($booking);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Booking not found'
            ], 404);
        }
    }

    /**
     * Get booking statistics
     */
    public function stats(Request $request)
    {
        $stats = $this->bookingService->getBookingStats($request->user()->id);
        return response()->json($stats);
    }

    /**
     * Create a new booking
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'tour_id' => 'required|exists:tours,id',
            'booking_date' => 'required|date|after:today',
            'participants' => 'required|integer|min:1|max:50',
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'required|string|max:20',
            'price_per_person' => 'nullable|numeric|min:0',
            'currency' => 'nullable|string|size:3',
            'special_requests' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $booking = $this->bookingService->createBooking($validator->validated());

            return response()->json([
                'message' => 'Booking created successfully',
                'data' => new BookingResource($booking)
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to create booking: ' . $e->getMessage()
            ], 400);
        }
    }

    /**
     * Update a booking
     */
    public function update(Request $request, string $bookingNumber)
    {
        $validator = Validator::make($request->all(), [
            'booking_date' => 'sometimes|date|after:today',
            'participants' => 'sometimes|integer|min:1|max:50',
            'special_requests' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $booking = $this->bookingService->updateBooking(
                $bookingNumber,
                $validator->validated(),
                $request->user()->id
            );

            return response()->json([
                'message' => 'Booking updated successfully',
                'data' => new BookingResource($booking)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Confirm a booking
     */
    public function confirm(Request $request, string $bookingNumber)
    {
        try {
            $booking = $this->bookingService->confirmBooking($bookingNumber, $request->user()->id);

            return response()->json([
                'message' => 'Booking confirmed successfully',
                'data' => new BookingResource($booking)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Cancel a booking
     */
    public function cancel(Request $request, string $bookingNumber)
    {
        $validator = Validator::make($request->all(), [
            'reason' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $booking = $this->bookingService->cancelBooking(
                $bookingNumber,
                $request->user()->id,
                $request->input('reason')
            );

            return response()->json([
                'message' => 'Booking cancelled successfully',
                'data' => new BookingResource($booking)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }
}
