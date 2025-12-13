<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\TourPricingTranslation;

class TourPricing extends Model
{
    protected $table = 'tour_pricing';

    protected $fillable = [
        'tour_id',
        'plan_type',
        'regular_price',
        'discount_price',
        'adult_price',
        'child_price',
        'features',
        'description',
        'allow_direct_payment',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'regular_price' => 'decimal:2',
        'discount_price' => 'decimal:2',
        'adult_price' => 'decimal:2',
        'child_price' => 'decimal:2',
        'features' => 'array',
        'allow_direct_payment' => 'boolean',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function translations(): HasMany
    {
        return $this->hasMany(TourPricingTranslation::class);
    }

    public function translation(?string $locale = null): ?TourPricingTranslation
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

    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }

    /**
     * Get plan type display name
     */
    public function getPlanTypeNameAttribute(): string
    {
        return match($this->plan_type) {
            'group' => 'Tour Grupal',
            'private' => 'Tour Privado',
            'photoSession' => 'Tour con Sesión Fotográfica',
            default => $this->plan_type,
        };
    }

    /**
     * Get discount percentage
     */
    public function getDiscountPercentageAttribute(): ?float
    {
        if (!$this->discount_price || $this->regular_price <= 0) {
            return null;
        }

        return round((($this->regular_price - $this->discount_price) / $this->regular_price) * 100, 0);
    }
}
