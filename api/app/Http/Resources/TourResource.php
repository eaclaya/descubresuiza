<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TourResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,
            'short_description' => $this->short_description,
            'features' => $this->features ?? [],
            'activities' => $this->activities ?? [],
            'faq' => $this->faq ?? [],
            'stops' => $this->stops ?? [],
            'included_services' => $this->included_services ?? [],
            'not_included_services' => $this->not_included_services ?? [],
            'category' => $this->category,
            'difficulty' => $this->difficulty,
            'duration_days' => $this->duration_days,
            'duration_hours' => $this->duration_hours,
            'base_price' => $this->base_price,
            'currency' => $this->currency,
            'max_participants' => $this->max_participants,
            'min_participants' => $this->min_participants,
            'is_featured' => $this->is_featured,
            'featured_image_url' => $this->featured_image_full_url,
            'meta_title' => $this->meta_title,
            'meta_description' => $this->meta_description,
            'images' => TourImageResource::collection($this->whenLoaded('images')),
            'itineraries' => TourItineraryResource::collection($this->whenLoaded('itineraries')),
            'testimonials' => TestimonialResource::collection($this->whenLoaded('testimonials')),
            'pricing' => TourPricingResource::collection($this->whenLoaded('pricing')),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
