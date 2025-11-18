<?php

namespace App\Providers;

use App\Events\OrderConfirmed;
use App\Events\PaymentProcessed;
use App\Listeners\SendOrderConfirmationEmail;
use App\Listeners\SendPaymentSuccessNotification;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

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
        //
    }

    public function shouldDiscoverEvents(): bool
    {
        return false;
    }
}
