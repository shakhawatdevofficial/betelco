<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProductCategoryRequest;
use App\Models\ProductCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductCategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Categories/Index', [
            'categories' => ProductCategory::orderBy('sort_order')->latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(ProductCategoryRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['image']);
        $data['slug'] = ! empty($data['slug']) ? Str::slug($data['slug']) : Str::slug($data['name']);
        $data['sort_order'] = $data['sort_order'] ?? 0;

        if ($request->hasFile('image')) {
            $data['image'] = '/storage/' . $request->file('image')->store('categories', 'public');
        }

        ProductCategory::create($data);

        return back()->with('status', 'Product category created successfully.');
    }

    public function update(ProductCategoryRequest $request, ProductCategory $category): RedirectResponse
    {
        $data = $request->safe()->except(['image']);
        $data['slug'] = ! empty($data['slug']) ? Str::slug($data['slug']) : Str::slug($data['name']);
        $data['sort_order'] = $data['sort_order'] ?? 0;

        if ($request->hasFile('image')) {
            if ($category->image && str_starts_with($category->image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $category->image));
            }
            $data['image'] = '/storage/' . $request->file('image')->store('categories', 'public');
        }

        $category->update($data);

        return back()->with('status', 'Product category updated successfully.');
    }

    public function destroy(ProductCategory $category): RedirectResponse
    {
        if ($category->image && str_starts_with($category->image, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $category->image));
        }

        $category->delete();

        return back()->with('status', 'Product category deleted successfully.');
    }
}
