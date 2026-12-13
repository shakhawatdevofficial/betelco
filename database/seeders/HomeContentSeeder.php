<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\ManufacturingStep;
use App\Models\News;
use App\Models\Product;
use App\Models\Project;
use App\Models\Resource;
use App\Models\Solution;
use App\Models\WhyChooseUs;
use Illuminate\Database\Seeder;

class HomeContentSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            ['name' => 'Distribution Transformer', 'slug' => 'distribution-transformer', 'image' => '/images/banner/Industrial Transformer at Betelco Factory.png', 'sort_order' => 1],
            ['name' => 'Power Transformer', 'slug' => 'power-transformer', 'image' => '/images/banner/Sunset Power Transformer Substation.png', 'sort_order' => 2],
            ['name' => 'Dry Type Transformer', 'slug' => 'dry-type-transformer', 'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png', 'sort_order' => 3],
            ['name' => 'Special Purpose Transformer', 'slug' => 'special-purpose-transformer', 'image' => '/images/banner/Industrial Transformer at Betelco Factory.png', 'sort_order' => 4],
            ['name' => 'Package Substation', 'slug' => 'package-substation', 'image' => '/images/banner/Sunset Power Transformer Substation.png', 'sort_order' => 5],
        ];
        foreach ($products as $item) {
            Product::updateOrCreate(['slug' => $item['slug']], $item);
        }

        $solutions = [
            ['name' => 'Power & Utility', 'slug' => 'power-utility', 'icon' => 'Zap', 'sort_order' => 1],
            ['name' => 'Industrial', 'slug' => 'industrial', 'icon' => 'Cog', 'sort_order' => 2],
            ['name' => 'Commercial', 'slug' => 'commercial', 'icon' => 'Building2', 'sort_order' => 3],
            ['name' => 'Renewable Energy', 'slug' => 'renewable-energy', 'icon' => 'Sun', 'sort_order' => 4],
            ['name' => 'Infrastructure', 'slug' => 'infrastructure', 'icon' => 'RadioTower', 'sort_order' => 5],
        ];
        foreach ($solutions as $item) {
            Solution::updateOrCreate(['slug' => $item['slug']], $item);
        }

        $steps = [
            ['title' => 'Design &', 'subtitle' => 'Engineering', 'icon' => 'ClipboardPen', 'sort_order' => 1],
            ['title' => 'Material', 'subtitle' => 'Procurement', 'icon' => 'Layers', 'sort_order' => 2],
            ['title' => 'Manufacturing', 'subtitle' => '& Assembly', 'icon' => 'Factory', 'sort_order' => 3],
            ['title' => 'Testing &', 'subtitle' => 'Quality Control', 'icon' => 'FlaskConical', 'sort_order' => 4],
            ['title' => 'Delivery &', 'subtitle' => 'Installation', 'icon' => 'Truck', 'sort_order' => 5],
        ];
        foreach ($steps as $item) {
            ManufacturingStep::updateOrCreate(['title' => $item['title'], 'subtitle' => $item['subtitle']], $item);
        }

        $projects = [
            ['title' => '132/33 kV Substation Project', 'slug' => '132-33-kv-substation-project', 'location' => 'Dhaka', 'image' => '/images/banner/Sunset Power Transformer Substation.png', 'sort_order' => 1],
            ['title' => 'Industrial Power Supply', 'slug' => 'industrial-power-supply', 'location' => 'Chattogram', 'image' => '/images/banner/Industrial Transformer at Betelco Factory.png', 'sort_order' => 2],
            ['title' => 'Utility Distribution Project', 'slug' => 'utility-distribution-project', 'location' => 'Rajshahi', 'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png', 'sort_order' => 3],
            ['title' => 'Commercial Facility', 'slug' => 'commercial-facility', 'location' => 'Sylhet', 'image' => '/images/banner/Sunset Power Transformer Substation.png', 'sort_order' => 4],
        ];
        foreach ($projects as $item) {
            Project::updateOrCreate(['slug' => $item['slug']], $item);
        }

        $reasons = [
            ['title' => 'Proven Engineering Expertise', 'sort_order' => 1],
            ['title' => 'High Quality & Long Service Life', 'sort_order' => 2],
            ['title' => 'Energy Efficient & Cost Effective', 'sort_order' => 3],
            ['title' => 'Customized Solutions', 'sort_order' => 4],
            ['title' => 'Reliable After-Sales Support', 'sort_order' => 5],
        ];
        foreach ($reasons as $item) {
            WhyChooseUs::updateOrCreate(['title' => $item['title']], $item);
        }

        $clients = [
            ['name' => 'SIEMENS', 'color' => 'text-teal-700', 'sort_order' => 1],
            ['name' => 'DPDC', 'color' => 'text-[#0B2847]', 'sort_order' => 2],
            ['name' => 'BPDB', 'color' => 'text-blue-700', 'sort_order' => 3],
            ['name' => 'PGCB', 'color' => 'text-emerald-700', 'sort_order' => 4],
            ['name' => 'DESCO', 'color' => 'text-sky-700', 'sort_order' => 5],
            ['name' => 'REB', 'color' => 'text-red-700', 'sort_order' => 6],
            ['name' => 'T.K. GROUP', 'color' => 'text-indigo-800', 'sort_order' => 7],
            ['name' => 'CONCORD', 'color' => 'text-[#0B2847]', 'sort_order' => 8],
            ['name' => 'RAHIMAFROOZ', 'color' => 'text-blue-800', 'sort_order' => 9],
            ['name' => 'BRAC', 'color' => 'text-pink-600', 'sort_order' => 10],
            ['name' => 'GRAMEENPHONE', 'color' => 'text-sky-500', 'sort_order' => 11],
            ['name' => 'TRANSCOM', 'color' => 'text-slate-700', 'sort_order' => 12],
        ];
        foreach ($clients as $item) {
            Client::updateOrCreate(['name' => $item['name']], $item);
        }

        $news = [
            ['title' => 'New 33/11 kV Transformer Delivered for Industrial Project', 'slug' => 'new-33-11-kv-transformer-delivered', 'category' => 'Company News', 'published_date' => 'Dec 05, 2026', 'image' => '/images/banner/Sunset Power Transformer Substation.png'],
            ['title' => 'Participated in Power & Energy Expo 2026', 'slug' => 'participated-in-power-energy-expo-2026', 'category' => 'Event', 'published_date' => 'Nov 28, 2026', 'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png'],
            ['title' => 'New Production Line Commissioned', 'slug' => 'new-production-line-commissioned', 'category' => 'Company News', 'published_date' => 'Nov 15, 2026', 'image' => '/images/banner/Industrial Transformer at Betelco Factory.png'],
            ['title' => 'Commitment to a Greener Future', 'slug' => 'commitment-to-a-greener-future', 'category' => 'Sustainability', 'published_date' => 'Nov 02, 2026', 'image' => '/images/banner/Sunset Power Transformer Substation.png'],
        ];
        foreach ($news as $item) {
            News::updateOrCreate(['slug' => $item['slug']], $item);
        }

        $resources = [
            ['title' => 'Company Profile (PDF)', 'sort_order' => 1],
            ['title' => 'Product Catalogue (PDF)', 'sort_order' => 2],
            ['title' => 'Technical Datasheet (PDF)', 'sort_order' => 3],
            ['title' => 'Certifications (PDF)', 'sort_order' => 4],
        ];
        foreach ($resources as $item) {
            Resource::updateOrCreate(['title' => $item['title']], $item);
        }
    }
}
