<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TourItineraryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $lang = strtolower($request->get('lang', 'es'));
        $lang = in_array($lang, ['es', 'en'], true) ? $lang : 'es';
        $translation = $this->translation($lang);

        return [
            'id' => $this->id,
            'day_number' => $this->day_number,
            'title' => $translation?->title ?? $this->title,
            'description' => $translation?->description ?? $this->description,
            'activities' => $this->normalizeSimpleList($translation?->activities ?? $this->activities, 'activity'),
            'meals_included' => $this->meals_included,
            'accommodation' => $this->accommodation,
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
