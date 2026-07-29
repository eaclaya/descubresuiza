<x-mail::message>
@if($locale === 'en')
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
@else
# ¡Bienvenido a {{ $appName }}!

Hola {{ $userName }},

Se ha creado una cuenta para ti en {{ $appName }}. Ya puedes iniciar sesión y empezar a explorar nuestros servicios.

## Tus Credenciales de Acceso

- **Email:** {{ $userEmail }}
- **Contraseña:** {{ $password }}

<x-mail::button :url="$loginUrl">
Iniciar Sesión
</x-mail::button>

## Aviso Importante de Seguridad

Por tu seguridad, te recomendamos encarecidamente que cambies tu contraseña después del primer inicio de sesión.

Si no esperabas este correo o crees que se ha enviado por error, contacta con nuestro equipo de soporte.

Un cordial saludo,<br>
Equipo de {{ $appName }}
@endif
</x-mail::message>
