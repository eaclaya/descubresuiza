<!doctype html>
<html lang="{{ $locale ?? 'es' }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>{{ $title }}</title>
    <style>
        body { margin: 0; padding: 0; background: #f4f4f4; color: #171717; font-family: Arial, Helvetica, sans-serif; }
        table { border-collapse: collapse; }
        img { border: 0; display: block; }
        a { color: #555b60; }
        .shell { width: 100%; background: #f4f4f4; }
        .card { width: 100%; max-width: 640px; background: #ffffff; border: 1px solid #e8e8e8; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,.06); }
        .header { padding: 28px 32px 24px; text-align: center; border-bottom: 1px solid #e8e8e8; }
        .logo { width: 104px; height: auto; margin: 0 auto 12px; }
        .brand { margin: 0; color: #171717; font: 700 28px Georgia, 'Times New Roman', serif; }
        .content { padding: 40px 48px; }
        .title { margin: 0 0 12px; color: #17212b; font: 700 32px Georgia, 'Times New Roman', serif; line-height: 1.2; }
        .lead { margin: 0 0 26px; color: #343a40; font-size: 16px; line-height: 1.65; }
        .label { margin: 0 0 10px; color: #17212b; font-size: 18px; font-weight: 700; }
        .panel { margin: 0 0 24px; border: 1px solid #dedede; border-radius: 10px; }
        .panel-cell { padding: 22px 24px; }
        .row { padding: 10px 0; border-bottom: 1px solid #ececec; font-size: 15px; line-height: 1.5; }
        .row:last-child { border-bottom: 0; }
        .muted { color: #666d72; }
        .order-badge { display: inline-block; margin: 0 0 24px; padding: 11px 18px; background: #f2e2bd; border-radius: 8px; color: #2e2921; font-weight: 700; letter-spacing: .02em; }
        .button { display: inline-block; padding: 14px 26px; border-radius: 8px; background: #e52329; color: #ffffff !important; font-size: 16px; font-weight: 700; text-decoration: none; }
        .button-wrap { padding-top: 6px; text-align: center; }
        .fallback { margin: 14px 0 0; color: #777; font-size: 12px; line-height: 1.5; word-break: break-all; }
        .footer { padding: 24px 32px 30px; border-top: 1px solid #e8e8e8; color: #777; text-align: center; font-size: 12px; line-height: 1.6; }
        @media only screen and (max-width: 680px) {
            .outer { padding: 16px !important; }
            .content { padding: 32px 24px !important; }
            .title { font-size: 27px !important; }
        }
    </style>
</head>
<body>
<table role="presentation" class="shell" width="100%">
    <tr>
        <td class="outer" align="center" style="padding: 32px 16px;">
            <table role="presentation" class="card" width="640">
                <tr>
                    <td class="header">
                        <img class="logo" src="{{ $logoUrl }}" alt="Descubre Suiza" width="104">
                        <p class="brand">Descubre Suiza</p>
                    </td>
                </tr>
                <tr>
                    <td class="content">
                        @yield('content')
                    </td>
                </tr>
                <tr>
                    <td class="footer">
                        <strong style="color:#343a40;">Descubre Suiza</strong><br>
                        Experiencias auténticas en Suiza<br>
                        <a href="mailto:info@descubresuiza.com">info@descubresuiza.com</a>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
</body>
</html>
