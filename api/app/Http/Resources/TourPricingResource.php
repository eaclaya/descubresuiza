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
        $lang = strtolower($request->get('lang', 'es'));
        $lang = in_array($lang, ['es', 'en'], true) ? $lang : 'es';
        $translation = $this->translation($lang);

        return [
            'id' => $this->id,
            'plan_type' => $this->plan_type,
            'plan_type_name' => $translation?->title ?? $this->plan_type_name,
            'regular_price' => $this->regular_price,
            'discount_price' => $this->discount_price,
            'adult_price' => $this->adult_price ?? $this->regular_price,
            'child_price' => $this->child_price ?? $this->discount_price ?? $this->regular_price,
            'discount_percentage' => $this->discount_percentage,
            'allow_direct_payment' => $this->allow_direct_payment,
            'features' => $this->normalizeSimpleList($translation?->features ?? $this->features ?? [], 'feature'),
            'description' => $translation?->description ?? $this->description,
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
        ];
    }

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
