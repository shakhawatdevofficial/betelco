<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $activeCategory = $request->query('category', 'all');

        $products = Product::with('category')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->latest()
            ->get();

        $categories = ProductCategory::orderBy('sort_order')->get();

        return Inertia::render('Public/Products', [
            'products' => $products,
            'categories' => $categories,
            'activeCategory' => $activeCategory,
        ]);
    }

    public function show(string $slug): Response
    {
        $product = Product::where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        return Inertia::render('Public/ProductDetail', [
            'product' => $product,
        ]);
    }
}
