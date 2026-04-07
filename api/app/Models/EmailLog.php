<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class EmailLog extends Model
{
    protected $fillable = [
        'mailable_class',
        'recipient_email',
        'recipient_name',
        'subject',
        'locale',
        'status',
        'related_type',
        'related_id',
        'related_reference',
        'error_message',
        'provider_response',
        'sent_at',
    ];

    protected $casts = [
        'sent_at' => 'datetime',
    ];

    public function related(): MorphTo
    {
        return $this->morphTo();
    }

    public function markAsSent(): void
    {
        $this->update([
            'status' => 'sent',
            'sent_at' => now(),
        ]);
    }

    public function markAsFailed(string $error, ?string $providerResponse = null): void
    {
        $this->update([
            'status' => 'failed',
            'error_message' => $error,
            'provider_response' => $providerResponse,
        ]);
    }

    public function scopeFailed($query)
    {
        return $query->where('status', 'failed');
    }

    public function scopeSent($query)
    {
        return $query->where('status', 'sent');
    }

    public function getShortMailableNameAttribute(): string
    {
        return class_basename($this->mailable_class);
    }
}
