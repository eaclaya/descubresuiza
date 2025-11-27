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
            'adult_unit_price' => $this->adult_unit_price,
            'child_unit_price' => $this->child_unit_price,
            'subtotal' => $this->subtotal,
            'tour_date' => $this->tour_date->format('Y-m-d'),
            'participants' => $this->participants,
            'adults' => $this->adults,
            'children' => $this->children,
            'plan_type' => $this->plan_type,
            'pricing_breakdown' => $this->pricing_breakdown,
            'participant_details' => $this->participant_details,
            'special_requests' => $this->special_requests,
        ];
    }
}
