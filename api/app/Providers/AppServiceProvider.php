<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        RateLimiter::for('orders', function (Request $request) {
            if (app()->environment('local')) {
                return Limit::none();
            }

            $key = $request->user()?->id ?: $request->ip();

            return [
                Limit::perMinute(1)->by($key)->response(function (Request $request) {
                    $lang = strtolower($request->query('lang', $request->header('Accept-Language', 'es')));

                    $messages = [
                        'es' => 'Demasiados intentos de reserva. Por favor, espere un momento antes de intentarlo de nuevo.',
                        'en' => 'Too many order attempts. Please wait a moment before trying again.',
                        'de' => 'Zu viele Bestellversuche. Bitte warten Sie einen Moment, bevor Sie es erneut versuchen.',
                        'fr' => 'Trop de tentatives de réservation. Veuillez patienter un moment avant de réessayer.',
                    ];

                    $shortLang = substr($lang, 0, 2);
                    $message = $messages[$shortLang] ?? $messages['es'];

                    return response()->json([
                        'message' => $message
                    ], 429);
                }),
            ];
        });
    }
}
