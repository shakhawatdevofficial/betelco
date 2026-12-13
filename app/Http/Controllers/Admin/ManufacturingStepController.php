<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ManufacturingStepRequest;
use App\Models\ManufacturingStep;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ManufacturingStepController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Manufacturing/Index', [
            'steps' => ManufacturingStep::orderBy('sort_order')->latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(ManufacturingStepRequest $request): RedirectResponse
    {
        ManufacturingStep::create($request->validated());

        return back()->with('status', 'Manufacturing step created successfully.');
    }

    public function update(ManufacturingStepRequest $request, ManufacturingStep $manufacturingStep): RedirectResponse
    {
        $manufacturingStep->update($request->validated());

        return back()->with('status', 'Manufacturing step updated successfully.');
    }

    public function destroy(ManufacturingStep $manufacturingStep): RedirectResponse
    {
        $manufacturingStep->delete();

        return back()->with('status', 'Manufacturing step deleted successfully.');
    }
}
