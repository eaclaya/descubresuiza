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

        $pricingMode = $this->pricing_mode ?? 'per_person';

        return [
            'id' => $this->id,
            'plan_type' => $this->plan_type,
            'plan_type_name' => $translation?->title ?? $this->plan_type_name,
            'pricing_mode' => $pricingMode,
            'regular_price' => $this->regular_price,
            'discount_price' => $this->discount_price,
            'adult_price' => $this->adult_price ?? $this->regular_price,
            'child_price' => $this->child_price ?? $this->discount_price ?? $this->regular_price,
            'manual_prices' => $pricingMode === 'manual' ? $this->normalizeManualPrices($this->manual_prices) : null,
            'discount_percentage' => $this->discount_percentage,
            'allow_direct_payment' => (bool) $this->allow_direct_payment && !empty(config('services.stripe.secret_key')) && !empty(config('services.stripe.key')),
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

    /**
     * Normalize manual prices to a consistent format
     * Returns an object with keys 1-8 and float values (or null)
     */
    private function normalizeManualPrices($prices): ?object
    {
        if (empty($prices)) {
            return null;
        }

        $normalized = new \stdClass();
        for ($i = 1; $i <= 8; $i++) {
            // Check both integer and string keys since PHP's json_decode
            // may convert numeric string keys to integers
            $value = $prices[$i] ?? $prices[(string) $i] ?? null;
            $key = (string) $i;
            $normalized->$key = ($value !== null && $value !== '')
                ? (float) $value
                : null;
        }

        return $normalized;
    }
}
