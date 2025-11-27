<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'tour_id',
        'plan_type',
        'quantity',
        'unit_price',
        'subtotal',
        'tour_date',
        'participants',
        'adults',
        'children',
        'adult_unit_price',
        'child_unit_price',
        'participant_details',
        'pricing_breakdown',
        'special_requests',
    ];

    protected $casts = [
        'unit_price' => 'decimal:2',
        'subtotal' => 'decimal:2',
        'adult_unit_price' => 'decimal:2',
        'child_unit_price' => 'decimal:2',
        'tour_date' => 'date',
        'participants' => 'integer',
        'adults' => 'integer',
        'children' => 'integer',
        'participant_details' => 'array',
        'pricing_breakdown' => 'array',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }
}
