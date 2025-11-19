<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'tour' => new TourResource($this->whenLoaded('tour')),
            'quantity' => $this->quantity,
            'unit_price' => $this->unit_price,
            'subtotal' => $this->subtotal,
            'tour_date' => $this->tour_date->format('Y-m-d'),
            'participants' => $this->participants,
            'participant_details' => $this->participant_details,
            'special_requests' => $this->special_requests,
        ];
    }
}
