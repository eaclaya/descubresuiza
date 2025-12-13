<?php

namespace App\Models;

use App\Models\TourItineraryTranslation;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TourItinerary extends Model
{
    use HasFactory;

    protected $fillable = [
        'tour_id',
        'day_number',
        'title',
        'description',
        'activities',
        'meals_included',
        'accommodation',
    ];

    protected $casts = [
        'activities' => 'array',
        'meals_included' => 'array',
        'day_number' => 'integer',
    ];

    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }

    public function translations(): HasMany
    {
        return $this->hasMany(TourItineraryTranslation::class);
    }

    public function translation(?string $locale = null): ?TourItineraryTranslation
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
}
