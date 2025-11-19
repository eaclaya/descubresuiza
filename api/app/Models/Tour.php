<?php

namespace App\Models;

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
        'featured_image_url',
        'meta_title',
        'meta_description',
        'seo_keywords',
    ];

    protected $casts = [
        'duration_hours' => 'decimal:2',
        'base_price' => 'decimal:2',
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
    ];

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

    public function getRouteKeyName(): string
    {
        return 'slug';
    }
}
