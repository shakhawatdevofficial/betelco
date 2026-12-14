<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\PhotoGalleryRequest;
use App\Models\GalleryCategory;
use App\Models\PhotoGallery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PhotoGalleryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/PhotoGallery/Index', [
            'photos' => PhotoGallery::orderBy('sort_order')->latest()->get(),
            'galleryCategories' => GalleryCategory::orderBy('sort_order')->get(),
            'status' => session('status'),
        ]);
    }

    public function store(PhotoGalleryRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            $data['image'] = '/storage/' . $request->file('image')->store('gallery', 'public');
        }

        PhotoGallery::create($data);

        return back()->with('status', 'Photo added to gallery successfully.');
    }

    public function update(PhotoGalleryRequest $request, PhotoGallery $photoGallery): RedirectResponse
    {
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            if (str_starts_with($photoGallery->image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $photoGallery->image));
            }
            $data['image'] = '/storage/' . $request->file('image')->store('gallery', 'public');
        }

        $photoGallery->update($data);

        return back()->with('status', 'Photo updated successfully.');
    }

    public function destroy(PhotoGallery $photoGallery): RedirectResponse
    {
        if (str_starts_with($photoGallery->image, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $photoGallery->image));
        }

        $photoGallery->delete();

        return back()->with('status', 'Photo deleted successfully.');
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100', 'unique:gallery_categories,name'],
        ]);

        GalleryCategory::create([
            'name' => $validated['name'],
            'sort_order' => (GalleryCategory::max('sort_order') ?? 0) + 1,
        ]);

        return back()->with('status', 'Gallery category added successfully.');
    }

    public function updateCategory(Request $request, GalleryCategory $galleryCategory): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100', 'unique:gallery_categories,name,' . $galleryCategory->id],
        ]);

        $oldName = $galleryCategory->name;
        $galleryCategory->update(['name' => $validated['name']]);

        PhotoGallery::where('category', $oldName)->update(['category' => $validated['name']]);

        return back()->with('status', 'Gallery category updated successfully.');
    }

    public function destroyCategory(GalleryCategory $galleryCategory): RedirectResponse
    {
        $photos = PhotoGallery::where('category', $galleryCategory->name)->get();
        foreach ($photos as $photo) {
            if ($photo->image && str_starts_with($photo->image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $photo->image));
            }
            $photo->delete();
        }

        $galleryCategory->delete();

        return back()->with('status', 'Gallery category and its photos deleted successfully.');
    }
}
