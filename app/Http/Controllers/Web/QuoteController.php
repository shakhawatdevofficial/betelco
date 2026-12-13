<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\Web\StoreQuoteRequest;
use App\Models\Product;
use App\Models\QuoteRequest;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class QuoteController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Quote', [
            'products' => Product::where('is_active', true)->orderBy('sort_order')->pluck('name'),
            'status' => session('status'),
        ]);
    }

    public function store(StoreQuoteRequest $request): RedirectResponse
    {
        QuoteRequest::create($request->validated());

        return back()->with('status', 'Your quotation request has been submitted! Our engineering team will contact you shortly.');
    }
}
