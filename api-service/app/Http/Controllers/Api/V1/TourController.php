<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\TourResource;
use App\Services\TourService;
use Illuminate\Http\Request;

class TourController extends Controller
{
    public function __construct(
        protected TourService $tourService
    ) {}

    /**
     * List all tours with filters
     */
    public function index(Request $request)
    {
        $filters = $request->only([
            'category',
            'difficulty',
            'min_price',
            'max_price',
            'duration_days',
            'search',
            'sort_by',
            'sort_order',
            'per_page',
        ]);

        $tours = $this->tourService->getTours($filters);

        return TourResource::collection($tours);
    }

    /**
     * Get featured tours
     */
    public function featured()
    {
        $tours = $this->tourService->getFeaturedTours();

        return TourResource::collection($tours);
    }

    /**
     * Get single tour by slug
     */
    public function show(string $slug)
    {
        $tour = $this->tourService->getTourBySlug($slug);

        return new TourResource($tour);
    }
}
