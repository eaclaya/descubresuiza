<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TourItineraryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'day_number' => $this->day_number,
            'title' => $this->title,
            'description' => $this->description,
            'activities' => $this->activities,
            'meals_included' => $this->meals_included,
            'accommodation' => $this->accommodation,
        ];
    }
}
