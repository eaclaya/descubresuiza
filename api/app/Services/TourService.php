<?php

namespace App\Services;

use App\Models\Tour;
use Illuminate\Database\Eloquent\Builder;

class TourService
{
    /**
     * Get filtered and paginated tours
     */
    public function getTours(array $filters = [], string $lang = 'es')
    {
        $query = Tour::query()
            ->where('is_active', true)
            ->with([
                'translations',
                'images',
                'itineraries.translations',
            ]);

        // Use translation table for English search
        if ($lang === 'en') {
            $query->leftJoin('tour_translations as tt', function ($join) use ($lang) {
                $join->on('tt.tour_id', '=', 'tours.id')->where('tt.locale', '=', $lang);
            });
            $query->select('tours.*');
        }

        // Apply filters
        if (!empty($filters['category'])) {
            $query->where('category', $filters['category']);
        }

        if (!empty($filters['difficulty'])) {
            $query->where('difficulty', $filters['difficulty']);
        }

        if (!empty($filters['min_price'])) {
            $query->where('base_price', '>=', $filters['min_price']);
        }

        if (!empty($filters['max_price'])) {
            $query->where('base_price', '<=', $filters['max_price']);
        }

        if (!empty($filters['duration_days'])) {
            $query->where('duration_days', $filters['duration_days']);
        }

        // Apply search
        if (!empty($filters['search'])) {
            $query->where(function (Builder $q) use ($filters, $lang) {
                if ($lang === 'en') {
                    $q->where('tt.title', 'ILIKE', "%{$filters['search']}%")
                        ->orWhere('tt.description', 'ILIKE', "%{$filters['search']}%")
                        ->orWhere('tt.short_description', 'ILIKE', "%{$filters['search']}%");
                }

                $q->orWhere('tours.title', 'ILIKE', "%{$filters['search']}%")
                    ->orWhere('tours.description', 'ILIKE', "%{$filters['search']}%")
                    ->orWhere('tours.short_description', 'ILIKE', "%{$filters['search']}%");
            });
        }

        // Apply sorting
        $sortBy = $filters['sort_by'] ?? 'recommended';
        $sortOrder = $filters['sort_order'] ?? 'asc';

        switch ($sortBy) {
            case 'price_asc':
                $query->orderBy('tours.base_price', 'asc');
                break;
            case 'price_desc':
                $query->orderBy('tours.base_price', 'desc');
                break;
            case 'duration':
                $query->orderBy('tours.duration_days', 'asc');
                break;
            case 'rating':
                // Use avg of reviews if available, otherwise fallback to sort_order
                $query->withAvg('reviews as avg_rating', 'rating')
                    ->orderByRaw('COALESCE(avg_rating, 4.8) DESC');
                break;
            case 'created_at':
                $query->orderBy('tours.created_at', 'desc');
                break;
            case 'recommended':
            case 'sort_order':
            default:
                $query->orderBy('tours.sort_order', 'asc')
                      ->orderBy('tours.id', 'asc');
                break;
        }

        $perPage = $filters['per_page'] ?? 15;

        return $query->paginate($perPage);
    }

    /**
     * Get featured tours
     */
    public function getFeaturedTours(string $lang = 'es')
    {
        return Tour::where('is_active', true)
            ->where('is_featured', true)
            ->with([
                'translations',
                'images',
                'itineraries.translations',
            ])
            ->orderBy('sort_order', 'asc')
            ->orderBy('id', 'asc')
            ->limit(6)
            ->get();
    }

    /**
     * Get single tour by slug
     */
    public function getTourBySlug(string $slug, string $lang = 'es')
    {
        return Tour::where('slug', $slug)
            ->where('is_active', true)
            ->with([
                'translations',
                'images',
                'pricing.translations',
                'itineraries.translations',
                'testimonials' => function ($query) {
                    $query->where('is_verified', true)
                        ->orderBy('created_at', 'desc')
                        ->limit(5);
                },
            ])
            ->firstOrFail();
    }
}
