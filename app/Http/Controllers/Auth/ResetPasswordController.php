<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ResetPasswordRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class ResetPasswordController extends Controller
{
    public function create(Request $request, string $token): Response
    {
        return Inertia::render('Auth/ResetPassword', [
            'token' => $token,
            'email' => $request->query('email', ''),
        ]);
    }

    public function store(ResetPasswordRequest $request): RedirectResponse
    {
        $record = DB::table('password_reset_tokens')
            ->where('email', $request->validated('email'))
            ->first();

        if (! $record || ! Hash::check($request->validated('token'), $record->token)) {
            return back()->withErrors([
                'email' => 'This password reset token is invalid or has expired.',
            ]);
        }

        if (now()->subMinutes(60)->gt($record->created_at)) {
            DB::table('password_reset_tokens')->where('email', $request->validated('email'))->delete();

            return back()->withErrors([
                'email' => 'This password reset token has expired. Please request a new one.',
            ]);
        }

        $user = User::where('email', $request->validated('email'))->firstOrFail();
        $user->forceFill([
            'password' => Hash::make($request->validated('password')),
        ])->save();

        DB::table('password_reset_tokens')->where('email', $request->validated('email'))->delete();

        return redirect()->route('login')->with('status', 'Your password has been reset successfully. You can now log in.');
    }
}
