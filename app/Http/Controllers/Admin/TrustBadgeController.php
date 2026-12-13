<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\TrustBadgeRequest;
use App\Models\TrustBadge;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class TrustBadgeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/TrustBadges/Index', [
            'badges' => TrustBadge::orderBy('sort_order')->latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(TrustBadgeRequest $request): RedirectResponse
    {
        TrustBadge::create($request->validated());

        return back()->with('status', 'Trust badge created successfully.');
    }

    public function update(TrustBadgeRequest $request, TrustBadge $trustBadge): RedirectResponse
    {
        $trustBadge->update($request->validated());

        return back()->with('status', 'Trust badge updated successfully.');
    }

    public function destroy(TrustBadge $trustBadge): RedirectResponse
    {
        $trustBadge->delete();

        return back()->with('status', 'Trust badge deleted successfully.');
    }
}
