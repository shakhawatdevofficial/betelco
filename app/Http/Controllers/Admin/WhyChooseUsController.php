<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\WhyChooseUsRequest;
use App\Models\WhyChooseUs;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class WhyChooseUsController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/WhyChooseUs/Index', [
            'items' => WhyChooseUs::orderBy('sort_order')->latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(WhyChooseUsRequest $request): RedirectResponse
    {
        WhyChooseUs::create($request->validated());

        return back()->with('status', 'Item created successfully.');
    }

    public function update(WhyChooseUsRequest $request, WhyChooseUs $whyChooseUs): RedirectResponse
    {
        $whyChooseUs->update($request->validated());

        return back()->with('status', 'Item updated successfully.');
    }

    public function destroy(WhyChooseUs $whyChooseUs): RedirectResponse
    {
        $whyChooseUs->delete();

        return back()->with('status', 'Item deleted successfully.');
    }
}
