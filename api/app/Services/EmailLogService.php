<?php

namespace App\Services;

use App\Models\EmailLog;
use Illuminate\Mail\Mailable;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

class EmailLogService
{
    /**
     * Send a mailable and log it.
     */
    public function send(
        string $recipientEmail,
        Mailable $mailable,
        ?string $recipientName = null,
        ?string $relatedType = null,
        ?int $relatedId = null,
        ?string $relatedReference = null,
        string $locale = 'es',
    ): EmailLog {
        $log = EmailLog::create([
            'mailable_class' => get_class($mailable),
            'recipient_email' => $recipientEmail,
            'recipient_name' => $recipientName,
            'subject' => $this->extractSubject($mailable),
            'locale' => $locale,
            'status' => 'queued',
            'related_type' => $relatedType,
            'related_id' => $relatedId,
            'related_reference' => $relatedReference,
        ]);

        try {
            Mail::to($recipientEmail)->send($mailable);

            $log->markAsSent();

            Log::info('Email sent', [
                'email_log_id' => $log->id,
                'mailable' => $log->short_mailable_name,
                'recipient' => $recipientEmail,
                'related_reference' => $relatedReference,
            ]);
        } catch (\Exception $e) {
            $providerResponse = $e instanceof TransportExceptionInterface
                ? $e->getDebug()
                : null;

            $log->markAsFailed($e->getMessage(), $providerResponse);

            Log::error('Email failed', [
                'email_log_id' => $log->id,
                'mailable' => $log->short_mailable_name,
                'recipient' => $recipientEmail,
                'error' => $e->getMessage(),
            ]);
        }

        return $log;
    }

    private function extractSubject(Mailable $mailable): string
    {
        try {
            $envelope = $mailable->envelope();
            return $envelope->subject ?? class_basename($mailable);
        } catch (\Throwable) {
            return class_basename($mailable);
        }
    }
}
