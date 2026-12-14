<?php

namespace App\Providers;

use App\Models\EmailSetting;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        try {
            if (Schema::hasTable('email_settings')) {
                $emailSetting = EmailSetting::first();
                if ($emailSetting) {
                    if ($emailSetting->mail_mailer) {
                        Config::set('mail.default', $emailSetting->mail_mailer);
                    }
                    Config::set('mail.mailers.smtp.scheme', $emailSetting->mail_scheme ?: null);
                    if ($emailSetting->mail_host) {
                        Config::set('mail.mailers.smtp.host', $emailSetting->mail_host);
                    }
                    if ($emailSetting->mail_port) {
                        Config::set('mail.mailers.smtp.port', (int) $emailSetting->mail_port);
                    }
                    Config::set('mail.mailers.smtp.username', $emailSetting->mail_username);
                    Config::set('mail.mailers.smtp.password', $emailSetting->mail_password);
                    Config::set('mail.mailers.smtp.encryption', $emailSetting->mail_encryption ?: null);
                    if ($emailSetting->mail_from_address) {
                        Config::set('mail.from.address', $emailSetting->mail_from_address);
                    }
                    if ($emailSetting->mail_from_name) {
                        Config::set('mail.from.name', $emailSetting->mail_from_name);
                    }
                }
            }
        } catch (\Throwable $e) {
            // Ignore during early setup or migrations
        }
    }
}
