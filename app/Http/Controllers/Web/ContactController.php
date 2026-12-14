<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\Web\ContactMessageRequest;
use App\Models\AdminNotification;
use App\Models\ContactMessage;
use App\Models\ContactSetting;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Contact', [
            'contact' => ContactSetting::first(),
            'status' => session('status'),
        ]);
    }

    public function store(ContactMessageRequest $request): RedirectResponse
    {
        $msg = ContactMessage::create($request->validated());

        AdminNotification::create([
            'type' => 'contact',
            'title' => 'New Contact Message',
            'message' => "From {$msg->name} ({$msg->phone})",
            'url' => '/admin/messages',
        ]);

        return back()->with('status', 'Thank you! Your message has been sent. We will contact you shortly.');
    }
}
