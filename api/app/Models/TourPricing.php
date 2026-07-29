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
        'pricing_mode',
        'regular_price',
        'discount_price',
        'adult_price',
        'child_price',
        'manual_prices',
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
        'manual_prices' => 'array',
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

    /**
     * Check if pricing mode is per person
     */
    public function isPerPersonPricing(): bool
    {
        return $this->pricing_mode === 'per_person' || $this->pricing_mode === null;
    }

    /**
     * Check if pricing mode is manual
     */
    public function isManualPricing(): bool
    {
        return $this->pricing_mode === 'manual';
    }

    /**
     * Get the price for a specific group size in manual pricing mode
     *
     * @param int $groupSize Number of people (1-8)
     * @return float|null The total price for that group size
     */
    public function getManualPriceForGroupSize(int $groupSize): ?float
    {
        if (!$this->isManualPricing() || !$this->manual_prices) {
            return null;
        }

        $groupSize = max(1, min(8, $groupSize));
        $prices = $this->manual_prices;

        // Check if price exists for this group size
        if (isset($prices[(string) $groupSize])) {
            return (float) $prices[(string) $groupSize];
        }

        // Fallback: find the nearest defined price
        for ($i = $groupSize; $i >= 1; $i--) {
            if (isset($prices[(string) $i])) {
                return (float) $prices[(string) $i];
            }
        }

        return null;
    }

    /**
     * Calculate total price based on pricing mode and participants
     *
     * @param int $adults Number of adults
     * @param int $children Number of children
     * @return float Total price
     */
    public function calculateTotalPrice(int $adults, int $children): float
    {
        $totalParticipants = $adults + $children;

        if ($this->isManualPricing()) {
            $manualPrice = $this->getManualPriceForGroupSize($totalParticipants);
            if ($manualPrice !== null) {
                return $manualPrice;
            }
            // Fallback to per-person if manual price not defined
        }

        // Per-person pricing calculation
        $adultPrice = $this->adult_price ?? $this->regular_price ?? 0;
        $childPrice = $this->child_price ?? $adultPrice;

        return ($adultPrice * $adults) + ($childPrice * $children);
    }

    /**
     * Get all manual prices as a structured array
     *
     * @return array Array of prices indexed by group size
     */
    public function getManualPricesArray(): array
    {
        $prices = [];
        $manualPrices = $this->manual_prices ?? [];

        for ($i = 1; $i <= 8; $i++) {
            $prices[$i] = isset($manualPrices[(string) $i])
                ? (float) $manualPrices[(string) $i]
                : null;
        }

        return $prices;
    }
}
