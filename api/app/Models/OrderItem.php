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
        'tour_date',
        'participants',
        'adults',
        'children',
        'participant_details',
        'special_requests',
    ];

    protected $casts = [
        'tour_date' => 'date',
        'participants' => 'integer',
        'adults' => 'integer',
        'children' => 'integer',
        'participant_details' => 'array',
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
