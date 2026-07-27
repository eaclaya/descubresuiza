<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TourPricingTranslation extends Model
{
    use HasFactory;

    protected $fillable = [
        'tour_pricing_id',
        'locale',
        'title',
        'description',
        'features',
    ];

    protected $casts = [
        'features' => 'array',
    ];

    public function tourPricing(): BelongsTo
    {
        return $this->belongsTo(TourPricing::class);
    }
}
