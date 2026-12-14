<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\AboutSection;
use App\Models\Client;
use App\Models\ContactSetting;
use App\Models\FounderMessage;
use App\Models\ManufacturingStep;
use App\Models\News;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\Project;
use App\Models\Resource;
use App\Models\Slider;
use App\Models\Solution;
use App\Models\TrustBadge;
use App\Models\Video;
use App\Models\WhyChooseUs;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Home', [
            'siteName' => 'Betelco',
            'slides' => Slider::where('is_active', true)->orderBy('sort_order')->get(),
            'trustBadges' => TrustBadge::where('is_active', true)->orderBy('sort_order')->get(),
            'about' => AboutSection::first(),
            'founderMessage' => FounderMessage::first(),
            'categories' => ProductCategory::orderBy('sort_order')->get(),
            'products' => Product::where('is_active', true)->orderBy('sort_order')->get(),
            'solutions' => Solution::where('is_active', true)->orderBy('sort_order')->get(),
            'manufacturingSteps' => ManufacturingStep::where('is_active', true)->orderBy('sort_order')->get(),
            'projects' => Project::where('is_active', true)->orderBy('sort_order')->get(),
            'videos' => Video::where('is_active', true)->orderBy('sort_order')->get(),
            'whyChooseUs' => WhyChooseUs::where('is_active', true)->orderBy('sort_order')->get(),
            'clients' => Client::where('is_active', true)->orderBy('sort_order')->get(),
            'news' => News::where('is_active', true)->latest()->get(),
            'resources' => Resource::where('is_active', true)->orderBy('sort_order')->get(),
            'contact' => ContactSetting::first(),
        ]);
    }
}
