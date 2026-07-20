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

    public function __construct(
        public Order $order
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Your Quote Request Has Been Approved',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.orders.approved',
            with: [
                'orderNumber' => $this->order->order_number,
                'customerName' => $this->order->customer_name,
            ],
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
