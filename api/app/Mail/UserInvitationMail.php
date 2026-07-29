<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class UserInvitationMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(
        public User $user,
        public string $password
    ) {}

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $subject = $this->recipientLocale() === 'en'
            ? 'Welcome to ' . config('app.name') . ' - Your Account Has Been Created'
            : 'Bienvenido a ' . config('app.name') . ' - Tu Cuenta Ha Sido Creada';

        return new Envelope(
            subject: $subject,
        );
    }

    /**
     * The invited user's own language preference, which defaults to Spanish — so staff
     * accounts get Spanish and a customer who chose English gets English.
     */
    protected function recipientLocale(): string
    {
        $locale = $this->user->profile?->language_preference;

        return in_array($locale, ['es', 'en'], true) ? $locale : 'es';
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            markdown: 'emails.users.invitation',
            with: [
                'userName' => $this->user->name,
                'userEmail' => $this->user->email,
                'password' => $this->password,
                'loginUrl' => config('app.frontend_url') . '/login',
                'appName' => config('app.name'),
                'locale' => $this->recipientLocale(),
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
