<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ContactSettingRequest;
use App\Models\ContactSetting;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactSettingController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Admin/ContactSettings/Index', [
            'contact' => ContactSetting::first(),
            'status' => session('status'),
        ]);
    }

    public function update(ContactSettingRequest $request): RedirectResponse
    {
        $contact = ContactSetting::firstOrFail();
        $contact->update($request->validated());

        return back()->with('status', 'Contact settings updated successfully.');
    }
}
