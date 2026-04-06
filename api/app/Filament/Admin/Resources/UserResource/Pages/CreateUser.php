<?php

namespace App\Filament\Admin\Resources\UserResource\Pages;

use App\Filament\Admin\Resources\UserResource;
use App\Mail\UserInvitationMail;
use App\Models\UserRole;
use Filament\Notifications\Notification;
use App\Services\EmailLogService;
use Filament\Resources\Pages\CreateRecord;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class CreateUser extends CreateRecord
{
    protected static string $resource = UserResource::class;

    protected ?string $generatedPassword = null;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        // Check if we need to auto-generate a password
        $autoGenerate = $this->data['auto_generate_password'] ?? false;

        if ($autoGenerate || empty($data['password'])) {
            // Generate a secure random password
            $this->generatedPassword = Str::password(12);
            $data['password'] = Hash::make($this->generatedPassword);
        } else {
            // Store the plain password before it gets hashed
            $this->generatedPassword = $data['password'];
        }

        return $data;
    }

    protected function afterCreate(): void
    {
        // Create user roles
        $roles = $this->data['user_roles'] ?? [];

        foreach ($roles as $role) {
            UserRole::create([
                'user_id' => $this->record->id,
                'role' => $role,
            ]);
        }

        // Send invitation email if enabled
        $sendInvitation = $this->data['send_invitation_email'] ?? false;

        if ($sendInvitation && $this->generatedPassword) {
            try {
                app(EmailLogService::class)->send(
                    recipientEmail: $this->record->email,
                    mailable: new UserInvitationMail($this->record, $this->generatedPassword),
                    recipientName: $this->record->name,
                    relatedType: 'User',
                    relatedId: $this->record->id,
                );

                Notification::make()
                    ->title('Invitation email sent')
                    ->body("Login credentials have been sent to {$this->record->email}")
                    ->success()
                    ->send();
            } catch (\Exception $e) {
                Notification::make()
                    ->title('Failed to send invitation email')
                    ->body($e->getMessage())
                    ->danger()
                    ->send();

                \Illuminate\Support\Facades\Log::error('Failed to send user invitation email', [
                    'user_id' => $this->record->id,
                    'email' => $this->record->email,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        // Clear the generated password from memory
        $this->generatedPassword = null;
    }
}
