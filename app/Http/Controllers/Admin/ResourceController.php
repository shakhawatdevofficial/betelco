<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ResourceRequest;
use App\Models\Resource;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ResourceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Resources/Index', [
            'resources' => Resource::orderBy('sort_order')->latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(ResourceRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['file']);

        if ($request->hasFile('file')) {
            $data['file_path'] = '/storage/' . $request->file('file')->store('resources', 'public');
        }

        Resource::create($data);

        return back()->with('status', 'Resource created successfully.');
    }

    public function update(ResourceRequest $request, Resource $resource): RedirectResponse
    {
        $data = $request->safe()->except(['file']);

        if ($request->hasFile('file')) {
            if ($resource->file_path && str_starts_with($resource->file_path, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $resource->file_path));
            }
            $data['file_path'] = '/storage/' . $request->file('file')->store('resources', 'public');
        }

        $resource->update($data);

        return back()->with('status', 'Resource updated successfully.');
    }

    public function destroy(Resource $resource): RedirectResponse
    {
        if ($resource->file_path && str_starts_with($resource->file_path, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $resource->file_path));
        }

        $resource->delete();

        return back()->with('status', 'Resource deleted successfully.');
    }
}
