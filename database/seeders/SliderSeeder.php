<?php

namespace Database\Seeders;

use App\Models\Slider;
use Illuminate\Database\Seeder;

class SliderSeeder extends Seeder
{
    public function run(): void
    {
        $slides = [
            [
                'eyebrow' => 'TRANSFORMER MANUFACTURER IN BANGLADESH',
                'title' => 'Reliable & Efficient',
                'highlight' => 'Transformer Solutions',
                'subtitle' => 'for a Stronger Tomorrow',
                'description' => 'Designing and manufacturing high-quality, durable and energy-efficient transformers for utilities, industries and infrastructure across Bangladesh and beyond.',
                'image' => '/images/banner/Industrial Transformer at Betelco Factory.png',
                'primary_cta_text' => 'Our Products',
                'primary_cta_url' => '/products',
                'secondary_cta_text' => 'Get a Quote',
                'secondary_cta_url' => '/quote',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'eyebrow' => 'ISO & BSTI CERTIFIED MANUFACTURING',
                'title' => 'Precision-Built',
                'highlight' => 'Power & Distribution',
                'subtitle' => 'Transformers',
                'description' => 'Engineered with advanced winding technology and strict quality control to deliver uninterrupted power for industrial and commercial facilities.',
                'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png',
                'primary_cta_text' => 'Our Products',
                'primary_cta_url' => '/products',
                'secondary_cta_text' => 'Get a Quote',
                'secondary_cta_url' => '/quote',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'eyebrow' => 'TRUSTED BY UTILITIES & INDUSTRIES',
                'title' => 'Powering National',
                'highlight' => 'Substation & Grid',
                'subtitle' => 'Infrastructure',
                'description' => 'Custom-engineered transformer solutions backed by responsive after-sales support and decades of manufacturing excellence.',
                'image' => '/images/banner/Sunset Power Transformer Substation.png',
                'primary_cta_text' => 'Our Products',
                'primary_cta_url' => '/products',
                'secondary_cta_text' => 'Get a Quote',
                'secondary_cta_url' => '/quote',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ];

        foreach ($slides as $slide) {
            Slider::create($slide);
        }
    }
}
