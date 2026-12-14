<?php

namespace Database\Seeders;

use App\Models\NavItem;
use Illuminate\Database\Seeder;

class NavItemSeeder extends Seeder
{
    public function run(): void
    {
        NavItem::query()->delete();

        NavItem::create(['label' => 'Home', 'href' => '/', 'sort_order' => 1]);

        $about = NavItem::create(['label' => 'About', 'href' => '/about', 'sort_order' => 2]);
        NavItem::create(['label' => 'COMPANY PROFILE', 'href' => '/about', 'parent_id' => $about->id, 'sort_order' => 1]);
        NavItem::create(['label' => 'PHOTO GALLERY', 'href' => '/photo-gallery', 'parent_id' => $about->id, 'sort_order' => 2]);
        NavItem::create(['label' => 'MISSION & VALUES', 'href' => '/about#mission', 'parent_id' => $about->id, 'sort_order' => 3]);
        NavItem::create(['label' => 'QUALITY POLICY', 'href' => '/about#quality', 'parent_id' => $about->id, 'sort_order' => 4]);

        NavItem::create(['label' => 'Products', 'href' => '/products', 'sort_order' => 3]);
        NavItem::create(['label' => 'Services', 'href' => '/services', 'sort_order' => 4]);
        NavItem::create(['label' => 'Clientele', 'href' => '/#clientele', 'sort_order' => 5]);
        NavItem::create(['label' => 'Careers', 'href' => '/careers', 'sort_order' => 6]);
        NavItem::create(['label' => 'Contact', 'href' => '/contact', 'sort_order' => 7]);
    }
}
