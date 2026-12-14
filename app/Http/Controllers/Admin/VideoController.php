<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class VideoController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Videos/Index', [
            'videos' => Video::orderBy('sort_order')->latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'video_url' => 'required|string|max:500',
            'thumbnail' => 'nullable|image|max:4096',
            'sort_order' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('thumbnail')) {
            $path = $request->file('thumbnail')->store('videos', 'public');
            $data['thumbnail'] = '/storage/' . $path;
        }

        $data['sort_order'] = $data['sort_order'] ?? 0;
        $data['is_active'] = $request->boolean('is_active', true);

        Video::create($data);

        return back()->with('status', 'Video added successfully.');
    }

    public function update(Request $request, Video $video)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'video_url' => 'required|string|max:500',
            'thumbnail' => 'nullable|image|max:4096',
            'sort_order' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('thumbnail')) {
            if ($video->thumbnail && str_starts_with($video->thumbnail, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $video->thumbnail));
            }
            $path = $request->file('thumbnail')->store('videos', 'public');
            $data['thumbnail'] = '/storage/' . $path;
        } else {
            unset($data['thumbnail']);
        }

        $data['sort_order'] = $data['sort_order'] ?? 0;
        $data['is_active'] = $request->boolean('is_active', true);

        $video->update($data);

        return back()->with('status', 'Video updated successfully.');
    }

    public function destroy(Video $video)
    {
        if ($video->thumbnail && str_starts_with($video->thumbnail, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $video->thumbnail));
        }

        $video->delete();

        return back()->with('status', 'Video deleted successfully.');
    }
}
