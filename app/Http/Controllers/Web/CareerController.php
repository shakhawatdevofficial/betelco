<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Career;
use Inertia\Inertia;
use Inertia\Response;

class CareerController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Careers', [
            'careers' => Career::where('is_active', true)->orderBy('sort_order')->latest()->get(),
        ]);
    }
}
