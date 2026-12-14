@php
    $siteSettings = \Illuminate\Support\Facades\Schema::hasTable('site_settings')
        ? \App\Models\SiteSetting::first()
        : null;
@endphp
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title inertia>{{ $siteSettings?->site_title ?? config('app.name', 'Betelco') }}</title>
        <link rel="icon" type="image/png" href="{{ $siteSettings?->favicon ?? '/images/favicon.png' }}" />
        @if($siteSettings?->meta_description)
            <meta name="description" content="{{ $siteSettings->meta_description }}" />
        @endif
        @if($siteSettings?->meta_keywords)
            <meta name="keywords" content="{{ $siteSettings->meta_keywords }}" />
        @endif
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
            href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
            rel="stylesheet"
        />
        <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        />
        @if($siteSettings?->custom_css)
            <style>{!! $siteSettings->custom_css !!}</style>
        @endif
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
        @if($siteSettings?->custom_script)
            {!! $siteSettings->custom_script !!}
        @endif
    </body>
</html>
