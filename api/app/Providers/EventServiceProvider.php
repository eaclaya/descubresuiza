<?php

namespace App\Providers;

use App\Events\OrderConfirmed;
use App\Events\PaymentProcessed;
use App\Listeners\SendOrderConfirmationEmail;
use App\Listeners\SendPaymentSuccessNotification;
use App\Models\EmailLog;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use Illuminate\Mail\Events\MessageFailed;
use Illuminate\Mail\Events\MessageSent;
use Illuminate\Support\Facades\Event;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        OrderConfirmed::class => [
            SendOrderConfirmationEmail::class,
        ],
        PaymentProcessed::class => [
            SendPaymentSuccessNotification::class,
        ],
    ];

    public function boot(): void
    {
        parent::boot();

        Event::listen(MessageSent::class, function (MessageSent $event) {
            $addresses = $event->message->getTo();
            foreach ($addresses as $address) {
                $email = method_exists($address, 'getAddress') ? $address->getAddress() : (string) $address;
                $log = EmailLog::where('recipient_email', $email)
                    ->where('status', 'queued')
                    ->latest()
                    ->first();
                if ($log) {
                    $log->markAsSent();
                }
            }
        });

        Event::listen(MessageFailed::class, function (MessageFailed $event) {
            $addresses = $event->message->getTo();
            foreach ($addresses as $address) {
                $email = method_exists($address, 'getAddress') ? $address->getAddress() : (string) $address;
                $log = EmailLog::where('recipient_email', $email)
                    ->where('status', 'queued')
                    ->latest()
                    ->first();
                if ($log) {
                    $log->markAsFailed('Mail delivery failed');
                }
            }
        });
    }

    public function shouldDiscoverEvents(): bool
    {
        return false;
    }
}
