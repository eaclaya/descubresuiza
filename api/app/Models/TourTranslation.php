<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TourTranslation extends Model
{
    use HasFactory;

    protected $fillable = [
        'tour_id',
        'locale',
        'slug',
        'title',
        'short_description',
        'description',
        'features',
        'activities',
        'faq',
        'stops',
        'included_services',
        'not_included_services',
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
        'seo_keywords' => 'array',
    ];

    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }
}
