<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Product;
use App\Models\Project;
use App\Models\QuoteRequest;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalProducts' => Product::count(),
                'activeProducts' => Product::where('is_active', true)->count(),
                'totalProjects' => Project::count(),
                'activeProjects' => Project::where('is_active', true)->count(),
                'totalQuotes' => QuoteRequest::count(),
                'pendingQuotes' => QuoteRequest::where('status', 'Pending')->count(),
                'totalClients' => Client::count(),
                'activeClients' => Client::where('is_active', true)->count(),
            ],
            'recentQuotes' => QuoteRequest::latest()
                ->take(5)
                ->get(['id', 'name', 'product_type', 'status', 'created_at']),
        ]);
    }
}
