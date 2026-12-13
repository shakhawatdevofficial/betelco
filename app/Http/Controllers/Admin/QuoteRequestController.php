<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QuoteRequestController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Quotes/Index', [
            'quotes' => QuoteRequest::latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function updateStatus(Request $request, QuoteRequest $quote): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:Pending,Reviewed,Responded'],
        ]);

        $quote->update($validated);

        return back()->with('status', 'Quote status updated.');
    }

    public function destroy(QuoteRequest $quote): RedirectResponse
    {
        $quote->delete();

        return back()->with('status', 'Quote request deleted.');
    }
}
