<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SolutionRequest;
use App\Models\Solution;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class SolutionController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Solutions/Index', [
            'solutions' => Solution::orderBy('sort_order')->latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(SolutionRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['slug'] = Str::slug($data['name']) . '-' . Str::random(4);
        Solution::create($data);

        return back()->with('status', 'Solution created successfully.');
    }

    public function update(SolutionRequest $request, Solution $solution): RedirectResponse
    {
        $solution->update($request->validated());

        return back()->with('status', 'Solution updated successfully.');
    }

    public function destroy(Solution $solution): RedirectResponse
    {
        $solution->delete();

        return back()->with('status', 'Solution deleted successfully.');
    }
}
