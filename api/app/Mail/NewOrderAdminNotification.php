<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewOrderAdminNotification extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(
        public Order $order
    ) {}

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New Order Submitted - Order #' . $this->order->order_number,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        $tourNames = $this->order->items->pluck('tour.title')->filter()->join(', ');
        $participantCount = $this->order->items->sum('participants');

        return new Content(
            markdown: 'emails.admin.new-order-submitted',
            with: [
                'orderNumber' => $this->order->order_number,
                'customerName' => $this->order->customer_name,
                'customerEmail' => $this->order->customer_email,
                'customerPhone' => $this->order->customer_phone,
                'total' => number_format($this->order->total, 2),
                'currency' => $this->order->currency,
                'createdAt' => $this->order->created_at?->format('Y-m-d H:i:s'),
                'tourNames' => $tourNames,
                'participantCount' => $participantCount,
                'adminUrl' => config('app.url') . '/admin/orders/' . $this->order->id,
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
