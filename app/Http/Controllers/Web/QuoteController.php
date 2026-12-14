<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\Web\StoreQuoteRequest;
use App\Models\AdminNotification;
use App\Models\ProductCategory;
use App\Models\QuoteRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QuoteController extends Controller
{
    public function index(Request $request): Response
    {
        $categories = ProductCategory::with([
            'products' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order'),
        ])->orderBy('sort_order')->get();

        return Inertia::render('Public/Quote', [
            'categories' => $categories,
            'selectedProduct' => $request->query('product', ''),
            'status' => session('status'),
        ]);
    }

    public function store(StoreQuoteRequest $request): RedirectResponse
    {
        $quote = QuoteRequest::create($request->validated());

        AdminNotification::create([
            'type' => 'quote',
            'title' => 'New Quote Request',
            'message' => "From {$quote->name} for {$quote->product_type}",
            'url' => '/admin/quotes',
        ]);

        return back()->with('status', 'Your quotation request has been submitted! Our engineering team will contact you shortly.');
    }
}
