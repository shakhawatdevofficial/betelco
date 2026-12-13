<?php

namespace App\Jobs;

use App\Mail\ResetPasswordMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;

class SendPasswordResetEmailJob implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public string $email,
        public string $resetUrl,
    ) {}

    public function handle(): void
    {
        Mail::to($this->email)->send(new ResetPasswordMail($this->resetUrl, $this->email));
    }
}
