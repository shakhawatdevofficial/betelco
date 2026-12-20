<?php

namespace App\Http\Middleware;

use App\Models\AdminNotification;
use App\Models\ContactSetting;
use App\Models\Resource;
use App\Models\NavItem;
use App\Models\ProductCategory;
use App\Models\SiteSetting;
use App\Models\SocialLink;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'navItems' => fn () => NavItem::whereNull('parent_id')
                ->where('is_active', true)
                ->with('children')
                ->orderBy('sort_order')
                ->get(),
            'contact' => fn () => ContactSetting::first(),
            'productCategories' => fn () => ProductCategory::orderBy('sort_order')->get(['id', 'name', 'slug']),
            'siteSettings' => fn () => SiteSetting::first(),
            'brochureUrl' => fn () => Resource::where('is_active', true)->where('section', 'projects')->orderBy('sort_order')->value('file_path') ?: SiteSetting::first()?->brochure_pdf ?: Resource::where('is_active', true)->orderBy('sort_order')->value('file_path'),
            'socialLinks' => fn () => SocialLink::where('is_active', true)->orderBy('sort_order')->get(),
            'notifications' => fn () => $request->user()
                ? [
                    'unreadCount' => AdminNotification::where('is_read', false)->count(),
                    'recent' => AdminNotification::latest()->take(6)->get(),
                ]
                : null,
        ];
    }
}
