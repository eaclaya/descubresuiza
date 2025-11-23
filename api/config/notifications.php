<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Admin Payment Notifications
    |--------------------------------------------------------------------------
    |
    | Configuration for admin email notifications when payments are received.
    |
    */

    'admin_payment_notifications' => [
        'enabled' => env('ADMIN_PAYMENT_NOTIFICATIONS_ENABLED', true),
        'subject_prefix' => env('ADMIN_PAYMENT_NOTIFICATIONS_SUBJECT_PREFIX', '[Payment]'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Customer Payment Notifications
    |--------------------------------------------------------------------------
    |
    | Configuration for customer email notifications for payment confirmations.
    |
    */

    'customer_payment_notifications' => [
        'enabled' => env('CUSTOMER_PAYMENT_NOTIFICATIONS_ENABLED', true),
    ],

];
