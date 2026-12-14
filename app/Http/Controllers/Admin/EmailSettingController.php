<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\EmailSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EmailSettingController extends Controller
{
    public function edit()
    {
        $setting = EmailSetting::first() ?? new EmailSetting([
            'mail_mailer' => config('mail.default', 'smtp'),
            'mail_scheme' => config('mail.mailers.smtp.scheme'),
            'mail_host' => config('mail.mailers.smtp.host'),
            'mail_port' => config('mail.mailers.smtp.port'),
            'mail_username' => config('mail.mailers.smtp.username'),
            'mail_password' => config('mail.mailers.smtp.password'),
            'mail_encryption' => config('mail.mailers.smtp.encryption'),
            'mail_from_address' => config('mail.from.address'),
            'mail_from_name' => config('mail.from.name'),
        ]);

        return Inertia::render('Admin/EmailSettings', [
            'setting' => $setting,
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'mail_mailer' => 'required|string|max:50',
            'mail_scheme' => 'nullable|string|max:50',
            'mail_host' => 'nullable|string|max:255',
            'mail_port' => 'nullable|integer|min:1|max:65535',
            'mail_username' => 'nullable|string|max:255',
            'mail_password' => 'nullable|string|max:255',
            'mail_encryption' => 'nullable|string|max:50',
            'mail_from_address' => 'nullable|email|max:255',
            'mail_from_name' => 'nullable|string|max:255',
        ]);

        $setting = EmailSetting::first();

        if ($setting) {
            $setting->update($data);
        } else {
            EmailSetting::create($data);
        }

        return back()->with('status', 'Email settings updated successfully.');
    }
}
