<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Reset Password</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f8fafc; padding: 32px; color: #0f172a;">
    <div style="max-width: 520px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 32px; border: 1px solid #e2e8f0;">
        <h2 style="color: #0B2847; margin-top: 0;">Betelco Admin Password Reset</h2>
        <p style="font-size: 14px; line-height: 1.6; color: #475569;">
            You are receiving this email because we received a password reset request for your admin account ({{ $email }}).
        </p>
        <div style="margin: 28px 0; text-align: center;">
            <a href="{{ $resetUrl }}" style="background-color: #F26522; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block;">
                Reset Password
            </a>
        </div>
        <p style="font-size: 12px; color: #64748b; line-height: 1.5;">
            This password reset link will expire in 60 minutes. If you did not request a password reset, no further action is required.
        </p>
    </div>
</body>
</html>
