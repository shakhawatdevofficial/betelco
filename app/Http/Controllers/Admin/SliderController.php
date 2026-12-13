<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SliderRequest;
use App\Models\Slider;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SliderController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Sliders/Index', [
            'sliders' => Slider::orderBy('sort_order')->latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function store(SliderRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('sliders', 'public');
            $data['image'] = '/storage/' . $path;
        }

        Slider::create($data);

        return back()->with('status', 'Slider created successfully.');
    }

    public function update(SliderRequest $request, Slider $slider): RedirectResponse
    {
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            if (str_starts_with($slider->image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $slider->image));
            }
            $path = $request->file('image')->store('sliders', 'public');
            $data['image'] = '/storage/' . $path;
        }

        $slider->update($data);

        return back()->with('status', 'Slider updated successfully.');
    }

    public function destroy(Slider $slider): RedirectResponse
    {
        if (str_starts_with($slider->image, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $slider->image));
        }

        $slider->delete();

        return back()->with('status', 'Slider deleted successfully.');
    }
}
