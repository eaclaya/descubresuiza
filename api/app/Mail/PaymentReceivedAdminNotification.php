<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PaymentReceivedAdminNotification extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(
        public Order $order
    ) {
        // Admin notifications are always Spanish, whatever locale the customer used.
        $this->locale('es');
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        // Admin notifications are always in Spanish, regardless of the customer's locale.
        return new Envelope(
            subject: 'Nuevo Pago Recibido - Pedido #' . $this->order->order_number,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            markdown: 'emails.admin.payment-received',
            with: [
                'orderNumber' => $this->order->order_number,
                'customerName' => $this->order->customer_name,
                'customerEmail' => $this->order->customer_email,
                'total' => number_format($this->order->total, 2),
                'currency' => $this->order->currency,
                'paidAt' => $this->order->paid_at?->format('Y-m-d H:i:s'),
                'tourNames' => $this->order->items
                    ->map(fn ($item) => $item->tour?->translation('es')?->title ?? $item->tour?->title ?? 'Tour desconocido')
                    ->join(', '),
                'participantCount' => $this->order->items->sum('participants'),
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
