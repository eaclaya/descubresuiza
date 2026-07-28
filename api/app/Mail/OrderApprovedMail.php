<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OrderApprovedMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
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
            ? 'Your Order Has Been Approved - Payment Link Inside'
            : 'Tu Pedido Ha Sido Aprobado - Enlace de Pago Incluido';

        return new Envelope(
            subject: $subject,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            markdown: 'emails.orders.approved',
            with: [
                'orderNumber' => $this->order->order_number,
                'customerName' => $this->order->customer_name,
                'total' => number_format($this->order->total, 2),
                'currency' => $this->order->currency,
                'paymentLink' => $this->order->stripe_payment_link,
                'locale' => $this->customerLocale,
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
