<?php

namespace App\Mail;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewBookingAdminNotification extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(
        public Booking $booking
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
            subject: 'Nueva Reserva - Reserva #' . $this->booking->booking_number,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        $tour = $this->booking->tour;
        $tourName = $tour?->translation('es')?->title ?? $tour?->title ?? 'Tour desconocido';

        return new Content(
            markdown: 'emails.admin.new-booking-submitted',
            with: [
                'bookingNumber' => $this->booking->booking_number,
                'customerName' => $this->booking->customer_name,
                'customerEmail' => $this->booking->customer_email,
                'customerPhone' => $this->booking->customer_phone,
                'tourName' => $tourName,
                'bookingDate' => $this->booking->booking_date?->locale('es')->translatedFormat('l, j \\d\\e F \\d\\e Y'),
                'participants' => $this->booking->participants,
                'pricePerPerson' => number_format($this->booking->price_per_person, 2),
                'subtotal' => number_format($this->booking->subtotal, 2),
                'tax' => number_format($this->booking->tax, 2),
                'total' => number_format($this->booking->total, 2),
                'currency' => $this->booking->currency,
                'specialRequests' => $this->booking->special_requests,
                'adminUrl' => config('app.frontend_url') . '/admin/bookings/' . $this->booking->id,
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
