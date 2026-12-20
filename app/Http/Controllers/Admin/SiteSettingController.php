<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SiteSettingRequest;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SiteSettingController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Admin/Settings/Index', [
            'settings' => SiteSetting::first(),
            'status' => session('status'),
        ]);
    }

    public function update(SiteSettingRequest $request): RedirectResponse
    {
        $settings = SiteSetting::firstOrFail();
        $data = $request->safe()->except(['logo', 'favicon', 'brochure_pdf']);

        if ($request->hasFile('logo')) {
            if ($settings->logo && str_starts_with($settings->logo, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $settings->logo));
            }
            $data['logo'] = '/storage/' . $request->file('logo')->store('settings', 'public');
        }

        if ($request->hasFile('favicon')) {
            if ($settings->favicon && str_starts_with($settings->favicon, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $settings->favicon));
            }
            $data['favicon'] = '/storage/' . $request->file('favicon')->store('settings', 'public');
        }

        if ($request->hasFile('brochure_pdf')) {
            if ($settings->brochure_pdf && str_starts_with($settings->brochure_pdf, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $settings->brochure_pdf));
            }
            $data['brochure_pdf'] = '/storage/' . $request->file('brochure_pdf')->store('settings', 'public');
        }

        $settings->update($data);

        return back()->with('status', 'Site settings updated successfully.');
    }
}
