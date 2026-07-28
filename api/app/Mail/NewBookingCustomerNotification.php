<?php

namespace App\Mail;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewBookingCustomerNotification extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(
        public Booking $booking,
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
            ? 'Booking Confirmation - Booking #' . $this->booking->booking_number
            : 'Confirmacion de Reserva - Reserva #' . $this->booking->booking_number;

        return new Envelope(
            subject: $subject,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        $tour = $this->booking->tour;
        $tourName = $tour?->translation($this->customerLocale)?->title ?? $tour?->title ?? 'Tour';

        return new Content(
            markdown: 'emails.bookings.new-booking-customer',
            with: [
                'bookingNumber' => $this->booking->booking_number,
                'customerName' => $this->booking->customer_name,
                'tourName' => $tourName,
                'bookingDate' => $this->booking->booking_date?->locale($this->customerLocale)->translatedFormat('l, j F Y'),
                'participants' => $this->booking->participants,
                'pricePerPerson' => number_format($this->booking->price_per_person, 2),
                'subtotal' => number_format($this->booking->subtotal, 2),
                'tax' => number_format($this->booking->tax, 2),
                'total' => number_format($this->booking->total, 2),
                'currency' => $this->booking->currency,
                'specialRequests' => $this->booking->special_requests,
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
