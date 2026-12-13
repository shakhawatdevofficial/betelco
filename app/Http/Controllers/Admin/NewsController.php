<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\NewsRequest;
use App\Models\News;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/News/Index', [
            'news' => News::latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(NewsRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['image']);
        $data['slug'] = Str::slug($data['title']) . '-' . Str::random(4);

        if ($request->hasFile('image')) {
            $data['image'] = '/storage/' . $request->file('image')->store('news', 'public');
        }

        News::create($data);

        return back()->with('status', 'News article created successfully.');
    }

    public function update(NewsRequest $request, News $news): RedirectResponse
    {
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            if (str_starts_with($news->image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $news->image));
            }
            $data['image'] = '/storage/' . $request->file('image')->store('news', 'public');
        }

        $news->update($data);

        return back()->with('status', 'News article updated successfully.');
    }

    public function destroy(News $news): RedirectResponse
    {
        if (str_starts_with($news->image, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $news->image));
        }

        $news->delete();

        return back()->with('status', 'News article deleted successfully.');
    }
}
