<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TestimonialResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'customer_name' => $this->customer_name,
            'rating' => $this->rating,
            'title' => $this->title,
            'content' => $this->content,
            'is_verified' => $this->is_verified,
            'is_featured' => $this->is_featured,
            'tour' => new TourResource($this->whenLoaded('tour')),
            'created_at' => $this->created_at,
        ];
    }
}
