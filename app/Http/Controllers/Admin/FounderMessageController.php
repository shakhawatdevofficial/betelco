<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\FounderMessageRequest;
use App\Models\FounderMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class FounderMessageController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Admin/Founder/Index', [
            'founder' => FounderMessage::first(),
            'status' => session('status'),
        ]);
    }

    public function update(FounderMessageRequest $request): RedirectResponse
    {
        $founder = FounderMessage::firstOrFail();
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            if (str_starts_with($founder->image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $founder->image));
            }
            $data['image'] = '/storage/' . $request->file('image')->store('founder', 'public');
        }

        $founder->update($data);

        return back()->with('status', "Founder's message updated successfully.");
    }
}
