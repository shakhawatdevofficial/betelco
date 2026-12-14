<?php

namespace Database\Seeders;

use App\Models\Page;
use Illuminate\Database\Seeder;

class PageSeeder extends Seeder
{
    public function run(): void
    {
        $pages = [
            [
                'title' => 'Mission & Values',
                'slug' => 'mission-values',
                'content' => '<h2>Our Mission</h2><p>To deliver reliable, energy-efficient electrical power solutions and transformers that empower industries and utilities across Bangladesh and beyond.</p><h2>Our Core Values</h2><ul><li>Engineering Excellence &amp; Quality</li><li>Customer-First 24/7 Support</li><li>Integrity &amp; Transparency</li></ul>',
                'is_active' => true,
            ],
            [
                'title' => 'Quality Policy',
                'slug' => 'quality-policy',
                'content' => '<h2>Quality Assurance</h2><p>Betelco is committed to manufacturing transformers and electrical equipment in strict compliance with ISO and BSTI standards.</p>',
                'is_active' => true,
            ],
            [
                'title' => 'Privacy Policy',
                'slug' => 'privacy-policy',
                'content' => '<h2>Privacy Policy</h2><p>We respect your privacy and protect all personal and business information submitted through our website.</p>',
                'is_active' => true,
            ],
        ];

        foreach ($pages as $page) {
            Page::updateOrCreate(['slug' => $page['slug']], $page);
        }
    }
}
