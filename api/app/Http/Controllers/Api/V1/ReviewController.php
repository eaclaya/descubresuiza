<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\ReviewResource;
use App\Services\ReviewService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewController extends Controller
{
    public function __construct(
        protected ReviewService $reviewService
    ) {}

    /**
     * Get reviews for a specific tour
     */
    public function index(Request $request, int $tourId)
    {
        $filters = $request->only(['rating', 'verified_only', 'per_page']);
        $reviews = $this->reviewService->getTourReviews($tourId, $filters);

        return ReviewResource::collection($reviews);
    }

    /**
     * Get review statistics for a tour
     */
    public function stats(int $tourId)
    {
        $stats = $this->reviewService->getTourReviewStats($tourId);

        return response()->json($stats);
    }

    /**
     * Get current user's reviews
     */
    public function myReviews(Request $request)
    {
        $reviews = $this->reviewService->getUserReviews($request->user()->id);

        return ReviewResource::collection($reviews);
    }

    /**
     * Create a new review
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'tour_id' => 'required|exists:tours,id',
            'booking_id' => 'nullable|exists:bookings,id',
            'rating' => 'required|integer|min:1|max:5',
            'title' => 'required|string|max:255',
            'comment' => 'required|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $review = $this->reviewService->createReview($validator->validated());

            return response()->json([
                'message' => 'Review submitted successfully and is pending approval',
                'data' => new ReviewResource($review)
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Update a review
     */
    public function update(Request $request, int $id)
    {
        $validator = Validator::make($request->all(), [
            'rating' => 'sometimes|integer|min:1|max:5',
            'title' => 'sometimes|string|max:255',
            'comment' => 'sometimes|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $review = $this->reviewService->updateReview($id, $validator->validated());

            return response()->json([
                'message' => 'Review updated successfully',
                'data' => new ReviewResource($review)
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Review not found or unauthorized'
            ], 404);
        }
    }

    /**
     * Delete a review
     */
    public function destroy(int $id)
    {
        try {
            $this->reviewService->deleteReview($id);

            return response()->json([
                'message' => 'Review deleted successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Review not found or unauthorized'
            ], 404);
        }
    }
}
