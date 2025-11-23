<?php

namespace App\Services;

use App\Models\Review;
use App\Models\Tour;
use Illuminate\Support\Facades\Auth;

class ReviewService
{
    /**
     * Get reviews for a tour
     */
    public function getTourReviews(int $tourId, array $filters = [])
    {
        $query = Review::where('tour_id', $tourId)
            ->where('is_approved', true)
            ->with('user')
            ->orderBy('created_at', 'desc');

        // Filter by rating
        if (!empty($filters['rating'])) {
            $query->where('rating', $filters['rating']);
        }

        // Filter by verified purchases
        if (!empty($filters['verified_only'])) {
            $query->where('is_verified', true);
        }

        $perPage = $filters['per_page'] ?? 10;

        return $query->paginate($perPage);
    }

    /**
     * Get user's reviews
     */
    public function getUserReviews(int $userId)
    {
        return Review::where('user_id', $userId)
            ->with('tour')
            ->orderBy('created_at', 'desc')
            ->get();
    }

    /**
     * Create a new review
     */
    public function createReview(array $data)
    {
        $userId = Auth::id();

        // Check if user already reviewed this tour
        $existingReview = Review::where('user_id', $userId)
            ->where('tour_id', $data['tour_id'])
            ->first();

        if ($existingReview) {
            throw new \Exception('You have already reviewed this tour.');
        }

        // Check if user has a booking for this tour (for verified status)
        $hasBooking = \DB::table('bookings')
            ->where('user_id', $userId)
            ->where('tour_id', $data['tour_id'])
            ->where('status', 'confirmed')
            ->exists();

        $review = Review::create([
            'user_id' => $userId,
            'tour_id' => $data['tour_id'],
            'booking_id' => $data['booking_id'] ?? null,
            'rating' => $data['rating'],
            'title' => $data['title'],
            'comment' => $data['comment'],
            'is_verified' => $hasBooking,
            'is_approved' => false, // Requires admin approval
        ]);

        return $review;
    }

    /**
     * Update review
     */
    public function updateReview(int $reviewId, array $data)
    {
        $review = Review::where('id', $reviewId)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        $review->update([
            'rating' => $data['rating'] ?? $review->rating,
            'title' => $data['title'] ?? $review->title,
            'comment' => $data['comment'] ?? $review->comment,
            'is_approved' => false, // Reset approval on edit
        ]);

        return $review->fresh();
    }

    /**
     * Delete review
     */
    public function deleteReview(int $reviewId)
    {
        $review = Review::where('id', $reviewId)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        $review->delete();
    }

    /**
     * Get tour average rating
     */
    public function getTourAverageRating(int $tourId)
    {
        return Review::where('tour_id', $tourId)
            ->where('is_approved', true)
            ->avg('rating');
    }

    /**
     * Get tour review statistics
     */
    public function getTourReviewStats(int $tourId)
    {
        $reviews = Review::where('tour_id', $tourId)
            ->where('is_approved', true)
            ->get();

        $total = $reviews->count();
        $average = $reviews->avg('rating');

        $distribution = [
            5 => $reviews->where('rating', 5)->count(),
            4 => $reviews->where('rating', 4)->count(),
            3 => $reviews->where('rating', 3)->count(),
            2 => $reviews->where('rating', 2)->count(),
            1 => $reviews->where('rating', 1)->count(),
        ];

        return [
            'total' => $total,
            'average' => round($average, 2),
            'distribution' => $distribution,
        ];
    }
}
