<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CareerRequest;
use App\Models\Career;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CareerController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Careers/Index', [
            'careers' => Career::orderBy('sort_order')->latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(CareerRequest $request): RedirectResponse
    {
        Career::create($request->validated());

        return back()->with('status', 'Job posting created successfully.');
    }

    public function update(CareerRequest $request, Career $career): RedirectResponse
    {
        $career->update($request->validated());

        return back()->with('status', 'Job posting updated successfully.');
    }

    public function destroy(Career $career): RedirectResponse
    {
        $career->delete();

        return back()->with('status', 'Job posting deleted successfully.');
    }
}
