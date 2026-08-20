<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewOrderCustomerNotification extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(
        public Order $order,
        public string $customerLocale = 'es'
    ) {
        // Pin the render locale so a queued mail doesn't inherit the worker's locale.
        $this->locale($this->customerLocale);
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $subject = $this->customerLocale === 'en'
            ? 'Order Confirmation - Order #' . $this->order->order_number
            : 'Confirmacion de Pedido - Pedido #' . $this->order->order_number;

        return new Envelope(
            subject: $subject,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        $participantCount = $this->order->items->sum('participants');

        $orderItems = $this->order->items->map(function ($item) {
            $tour = $item->tour;
            $tourName = $tour?->translation($this->customerLocale)?->title ?? $tour?->title ?? 'Tour';

            return [
                'tourName' => $tourName,
                'tourDate' => $item->tour_date?->locale($this->customerLocale)->translatedFormat('l, j F Y'),
                'participants' => $item->participants,
                'planType' => $item->plan_type === 'private'
                    ? ($this->customerLocale === 'en' ? 'Private' : 'Privado')
                    : ($this->customerLocale === 'en' ? 'Group' : 'Grupo'),
            ];
        });

        return new Content(
            view: 'emails.orders.new-order-customer',
            with: [
                'orderNumber' => $this->order->order_number,
                'customerName' => $this->order->customer_name,
                'orderItems' => $orderItems,
                'participantCount' => $participantCount,
                'notes' => $this->order->notes,
                'locale' => $this->customerLocale,
                'customerUrl' => rtrim(config('app.frontend_url'), '/')
                    . '/order-lookup?order=' . rawurlencode($this->order->order_number),
                'logoUrl' => rtrim(config('app.frontend_url'), '/') . '/logo.png',
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
