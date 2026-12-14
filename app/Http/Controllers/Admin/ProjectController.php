<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProjectRequest;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Projects/Index', [
            'projects' => Project::orderBy('sort_order')->latest()->paginate(20),
            'status' => session('status'),
        ]);
    }

    public function store(ProjectRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['image']);
        $data['slug'] = Str::slug($data['title']) . '-' . Str::random(4);

        if ($request->hasFile('image')) {
            $data['image'] = '/storage/' . $request->file('image')->store('projects', 'public');
        }

        Project::create($data);

        return back()->with('status', 'Project created successfully.');
    }

    public function update(ProjectRequest $request, Project $project): RedirectResponse
    {
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            if (str_starts_with($project->image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $project->image));
            }
            $data['image'] = '/storage/' . $request->file('image')->store('projects', 'public');
        }

        $project->update($data);

        return back()->with('status', 'Project updated successfully.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        if (str_starts_with($project->image, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $project->image));
        }

        $project->delete();

        return back()->with('status', 'Project deleted successfully.');
    }
}
