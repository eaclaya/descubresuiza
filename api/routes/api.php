<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\TourController;
use App\Http\Controllers\Api\V1\TourImageController;
use App\Http\Controllers\Api\V1\OrderController;
use App\Http\Controllers\Api\V1\PaymentController;
use App\Http\Controllers\Api\V1\TestimonialController;
use App\Http\Controllers\Api\V1\ContactController;
use App\Http\Controllers\Api\V1\ReviewController;
use App\Http\Controllers\Api\V1\UserFavoriteController;
use App\Http\Controllers\Api\V1\BookingController;
use App\Http\Controllers\HealthCheckController;

/*
|--------------------------------------------------------------------------
| API Routes - Version 1
|--------------------------------------------------------------------------
*/

// Health Check Routes (outside versioning for load balancers)
Route::get('/health', [HealthCheckController::class, 'simple']);
Route::get('/health/detailed', [HealthCheckController::class, 'detailed']);
Route::get('/health/ready', [HealthCheckController::class, 'ready']);
Route::get('/health/live', [HealthCheckController::class, 'live']);

Route::prefix('v1')->group(function () {

    // Authentication routes
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register']);
        Route::post('/login', [AuthController::class, 'login']);

        Route::middleware('auth:sanctum')->group(function () {
            Route::post('/logout', [AuthController::class, 'logout']);
            Route::get('/user', [AuthController::class, 'user']);
        });
    });

    // Tour routes (public)
    Route::prefix('tours')->group(function () {
        Route::get('/', [TourController::class, 'index']);
        Route::get('/featured', [TourController::class, 'featured']);
        Route::get('/{tour:slug}', [TourController::class, 'show']);

        // Tour image routes (public read, protected write)
        Route::get('/{tour}/images', [TourImageController::class, 'index']);

        Route::middleware('auth:sanctum')->group(function () {
            Route::post('/{tour}/images', [TourImageController::class, 'upload']);
            Route::put('/{tour}/images/{image}', [TourImageController::class, 'update']);
            Route::delete('/{tour}/images/{image}', [TourImageController::class, 'destroy']);
            Route::post('/{tour}/images/{image}/set-primary', [TourImageController::class, 'setPrimary']);
        });
    });

    // Order routes (protected)
    Route::middleware('auth:sanctum')->prefix('orders')->group(function () {
        Route::get('/', [OrderController::class, 'index']);
        Route::post('/', [OrderController::class, 'store'])->middleware('throttle:orders');
        Route::get('/{orderNumber}', [OrderController::class, 'show']);
        Route::put('/{orderNumber}/cancel', [OrderController::class, 'cancel']);

        // Admin-only order management
        Route::post('/{orderNumber}/approve', [OrderController::class, 'approve'])->middleware('admin');
        Route::post('/{orderNumber}/deny', [OrderController::class, 'deny'])->middleware('admin');
        Route::post('/{orderNumber}/resend-payment-link', [OrderController::class, 'resendPaymentLink'])->middleware('admin');
    });

    // Payment routes (protected)
    Route::middleware('auth:sanctum')->prefix('payments')->group(function () {
        Route::post('/create-intent', [PaymentController::class, 'createIntent']);
    });

    // Testimonial routes
    Route::prefix('testimonials')->group(function () {
        Route::get('/', [TestimonialController::class, 'index']);
        Route::post('/', [TestimonialController::class, 'store']);
    });

    // Contact & Quote routes (public)
    Route::post('/contact', [ContactController::class, 'store']);
    Route::post('/quotes', [ContactController::class, 'storeQuote']);

    // Review routes
    Route::prefix('reviews')->group(function () {
        // Public routes
        Route::get('/tours/{tourId}', [ReviewController::class, 'index']);
        Route::get('/tours/{tourId}/stats', [ReviewController::class, 'stats']);

        // Protected routes
        Route::middleware('auth:sanctum')->group(function () {
            Route::get('/my-reviews', [ReviewController::class, 'myReviews']);
            Route::post('/', [ReviewController::class, 'store']);
            Route::put('/{id}', [ReviewController::class, 'update']);
            Route::delete('/{id}', [ReviewController::class, 'destroy']);
        });
    });

    // User Favorites routes (protected)
    Route::middleware('auth:sanctum')->prefix('user-favorites')->group(function () {
        Route::get('/', [UserFavoriteController::class, 'index']);
        Route::get('/check/{tourId}', [UserFavoriteController::class, 'check']);
        Route::post('/', [UserFavoriteController::class, 'store']);
        Route::delete('/{tourId}', [UserFavoriteController::class, 'destroy']);
    });

    // Booking routes (protected)
    Route::middleware('auth:sanctum')->prefix('bookings')->group(function () {
        Route::get('/', [BookingController::class, 'index']);
        Route::get('/stats', [BookingController::class, 'stats']);
        Route::post('/', [BookingController::class, 'store']);
        Route::get('/{bookingNumber}', [BookingController::class, 'show']);
        Route::put('/{bookingNumber}', [BookingController::class, 'update']);
        Route::post('/{bookingNumber}/confirm', [BookingController::class, 'confirm']);
        Route::post('/{bookingNumber}/cancel', [BookingController::class, 'cancel']);
    });
});
