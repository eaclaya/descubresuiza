<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TourResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $lang = strtolower($request->get('lang', 'es'));
        $lang = in_array($lang, ['es', 'en'], true) ? $lang : 'es';
        $translation = $this->translation($lang);

        return [
            'id' => $this->id,
            'title' => $translation?->title ?? $this->title,
            'slug' => $this->slug,
            'description' => $translation?->description ?? $this->description,
            'short_description' => $translation?->short_description ?? $this->short_description,
            'features' => $this->normalizeSimpleList($translation?->features ?? $this->features ?? [], 'feature'),
            'activities' => $this->normalizeSimpleList($translation?->activities ?? $this->activities ?? [], 'activity'),
            'faq' => $translation?->faq ?? $this->faq ?? [],
            'stops' => $translation?->stops ?? $this->stops ?? [],
            'included_services' => $this->normalizeSimpleList($translation?->included_services ?? $this->included_services ?? [], 'service'),
            'not_included_services' => $this->normalizeSimpleList($translation?->not_included_services ?? $this->not_included_services ?? [], 'service'),
            'category' => $this->category,
            'difficulty' => $this->difficulty,
            'duration_days' => $this->duration_days,
            'duration_hours' => $this->duration_hours,
            'base_price' => $this->base_price,
            'currency' => $this->currency,
            'max_participants' => $this->max_participants,
            'min_participants' => $this->min_participants,
            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
            'featured_image_url' => $this->featured_image_full_url,
            'meta_title' => $translation?->meta_title ?? $this->meta_title,
            'meta_description' => $translation?->meta_description ?? $this->meta_description,
            'seo_keywords' => $translation?->seo_keywords ?? $this->seo_keywords,
            'images' => TourImageResource::collection($this->whenLoaded('images')),
            'pricing' => TourPricingResource::collection($this->whenLoaded('pricing')),
            'itineraries' => TourItineraryResource::collection($this->whenLoaded('itineraries')),
            'testimonials' => TestimonialResource::collection($this->whenLoaded('testimonials')),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }

    /**
     * Normalize repeaters saved as array-of-objects into a flat list of strings.
     */
    private function normalizeSimpleList($value, string $key): array
    {
        if (!is_array($value)) {
            return (array) $value;
        }

        if (empty($value)) {
            return [];
        }

        if (is_array($value[0] ?? null) && array_key_exists($key, $value[0])) {
            return array_values(array_filter(array_map(function ($item) use ($key) {
                return $item[$key] ?? null;
            }, $value)));
        }

        return $value;
    }
}
