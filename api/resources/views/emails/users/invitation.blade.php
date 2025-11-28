<x-mail::message>
# Welcome to {{ $appName }}!

Hello {{ $userName }},

An account has been created for you on {{ $appName }}. You can now log in and start exploring our services.

## Your Login Credentials

- **Email:** {{ $userEmail }}
- **Password:** {{ $password }}

<x-mail::button :url="$loginUrl">
Log In Now
</x-mail::button>

## Important Security Notice

For your security, we strongly recommend that you change your password after your first login.

If you did not expect this email or believe it was sent in error, please contact our support team.

Best regards,<br>
{{ $appName }} Team
</x-mail::message>
