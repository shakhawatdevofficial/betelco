<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\GalleryCategory;
use App\Models\PhotoGallery;
use Inertia\Inertia;
use Inertia\Response;

class PhotoGalleryController extends Controller
{
    public function index(): Response
    {
        $photos = PhotoGallery::where('is_active', true)->orderBy('sort_order')->latest()->get();
        $categories = GalleryCategory::orderBy('sort_order')->pluck('name');

        return Inertia::render('Public/PhotoGallery', [
            'photos' => $photos,
            'categories' => $categories,
        ]);
    }
}
