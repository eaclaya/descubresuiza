<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TourPricingResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'plan_type' => $this->plan_type,
            'plan_type_name' => $this->plan_type_name,
            'regular_price' => $this->regular_price,
            'discount_price' => $this->discount_price,
            'adult_price' => $this->adult_price ?? $this->regular_price,
            'child_price' => $this->child_price ?? $this->discount_price ?? $this->regular_price,
            'discount_percentage' => $this->discount_percentage,
            'allow_direct_payment' => $this->allow_direct_payment,
            'features' => $this->features ?? [],
            'description' => $this->description,
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
        ];
    }
}
