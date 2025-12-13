<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TourItineraryTranslation extends Model
{
    use HasFactory;

    protected $fillable = [
        'tour_itinerary_id',
        'locale',
        'title',
        'description',
        'activities',
    ];

    protected $casts = [
        'activities' => 'array',
    ];

    public function tourItinerary(): BelongsTo
    {
        return $this->belongsTo(TourItinerary::class);
    }
}
