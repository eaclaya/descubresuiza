<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AdminQuote extends Model
{
    use HasFactory;

    protected $fillable = [
        'customer_name',
        'customer_email',
        'customer_phone',
        'tour_interests',
        'participants',
        'preferred_dates',
        'budget_range',
        'special_requests',
        'status',
        'quoted_price',
        'quoted_details',
        'notes',
        'expires_at',
    ];

    protected $casts = [
        'participants' => 'integer',
        'preferred_dates' => 'array',
        'quoted_price' => 'decimal:2',
        'expires_at' => 'datetime',
    ];
}
