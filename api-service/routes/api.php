<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\TourController;
use App\Http\Controllers\Api\V1\TourImageController;
use App\Http\Controllers\Api\V1\OrderController;
use App\Http\Controllers\Api\V1\PaymentController;
use App\Http\Controllers\Api\V1\TestimonialController;
use App\Http\Controllers\Api\V1\ContactController;

/*
|--------------------------------------------------------------------------
| API Routes - Version 1
|--------------------------------------------------------------------------
*/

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
        Route::post('/', [OrderController::class, 'store']);
        Route::get('/{orderNumber}', [OrderController::class, 'show']);
        Route::put('/{orderNumber}/cancel', [OrderController::class, 'cancel']);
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
});
