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
    ) {
        // Admin notifications are always Spanish, whatever locale the customer used.
        $this->locale('es');
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Nueva Solicitud - Pedido #' . $this->order->order_number,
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

            return [
                'tourName' => $tour?->translation('es')?->title ?? $tour?->title ?? 'Tour desconocido',
                'tourDate' => $item->tour_date?->locale('es')->translatedFormat('l, j \\d\\e F \\d\\e Y'),
                'participants' => $item->participants,
                'planType' => $item->plan_type === 'private' ? 'Privado' : 'Grupo',
            ];
        });

        return new Content(
            view: 'emails.admin.new-order-submitted',
            with: [
                'orderNumber' => $this->order->order_number,
                'customerName' => $this->order->customer_name,
                'customerEmail' => $this->order->customer_email,
                'customerPhone' => $this->order->customer_phone,
                'orderItems' => $orderItems,
                'participantCount' => $participantCount,
                'adminUrl' => rtrim(config('app.url'), '/') . '/admin/orders/' . rawurlencode($this->order->order_number) . '/edit',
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
