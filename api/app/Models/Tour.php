<?php

namespace App\Models;

use App\Models\TourTranslation;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Tour extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'title',
        'slug',
        'description',
        'short_description',
        'features',
        'activities',
        'faq',
        'stops',
        'included_services',
        'not_included_services',
        'duration_days',
        'duration_hours',
        'max_participants',
        'min_participants',
        'difficulty',
        'category',
        'base_price',
        'currency',
        'is_active',
        'is_featured',
        'sort_order',
        'featured_image_url',
        'meta_title',
        'meta_description',
        'seo_keywords',
    ];

    protected $casts = [
        'features' => 'array',
        'activities' => 'array',
        'faq' => 'array',
        'stops' => 'array',
        'included_services' => 'array',
        'not_included_services' => 'array',
        'duration_hours' => 'integer',
        'base_price' => 'decimal:2',
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
        'sort_order' => 'integer',
    ];

    protected $appends = ['featured_image_full_url'];

    /**
     * Get translations for the tour
     */
    public function translations(): HasMany
    {
        return $this->hasMany(TourTranslation::class);
    }

    /**
     * Get translation for a locale with Spanish fallback
     */
    public function translation(?string $locale = null): ?TourTranslation
    {
        $locale = $locale ?: app()->getLocale() ?? 'es';

        if ($this->relationLoaded('translations')) {
            return $this->translations->firstWhere('locale', $locale)
                ?? $this->translations->firstWhere('locale', 'es');
        }

        return $this->translations()
            ->where('locale', $locale)
            ->first()
            ?? $this->translations()
                ->where('locale', 'es')
                ->first();
    }

    /**
     * Get the full URL for the featured image
     */
    public function getFeaturedImageFullUrlAttribute(): ?string
    {
        if (!$this->featured_image_url) {
            return null;
        }

        // If it's already a full URL, return it
        if (str_starts_with($this->featured_image_url, 'http')) {
            return $this->featured_image_url;
        }

        // Generate full URL from Digital Ocean Spaces
        return \Storage::disk('do')->url($this->featured_image_url);
    }

    public function pricing(): HasMany
    {
        return $this->hasMany(TourPricing::class)->orderBy('sort_order');
    }

    public function images(): HasMany
    {
        return $this->hasMany(TourImage::class);
    }

    public function itineraries(): HasMany
    {
        return $this->hasMany(TourItinerary::class)->orderBy('day_number');
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function testimonials(): HasMany
    {
        return $this->hasMany(Testimonial::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function favorites(): HasMany
    {
        return $this->hasMany(UserFavorite::class);
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
