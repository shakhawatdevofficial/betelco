<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AboutSectionRequest;
use App\Models\AboutSection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AboutSectionController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Admin/About/Index', [
            'about' => AboutSection::first(),
            'status' => session('status'),
        ]);
    }

    public function update(AboutSectionRequest $request): RedirectResponse
    {
        $about = AboutSection::firstOrFail();
        $data = $request->safe()->except(['main_image', 'secondary_image']);

        if ($request->hasFile('main_image')) {
            if (str_starts_with($about->main_image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $about->main_image));
            }
            $data['main_image'] = '/storage/' . $request->file('main_image')->store('about', 'public');
        }

        if ($request->hasFile('secondary_image')) {
            if (str_starts_with($about->secondary_image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $about->secondary_image));
            }
            $data['secondary_image'] = '/storage/' . $request->file('secondary_image')->store('about', 'public');
        }

        $about->update($data);

        return back()->with('status', 'About section updated successfully.');
    }
}
