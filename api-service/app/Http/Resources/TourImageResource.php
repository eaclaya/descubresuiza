<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TourImageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'image_url' => $this->full_url,
            'image_path' => $this->image_path,
            'alt_text' => $this->alt_text,
            'width' => $this->width,
            'height' => $this->height,
            'file_size' => $this->file_size,
            'is_primary' => $this->is_primary,
            'sort_order' => $this->sort_order,
        ];
    }
}
