<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class GeneratorProductSeeder extends Seeder
{
    public function run(): void
    {
        $category = ProductCategory::where('slug', 'diesel-gas-generators')->first();
        if (! $category) {
            return;
        }

        $items = [
            [
                'name' => 'DIESEL GENERATORS',
                'short_description' => '<p>Forest City / WellandPower / FG Wilson<br><strong>ENGINE:</strong> Perkins, VOLVO PENTA, MTU<br><strong>ALTERNATOR:</strong> Stamford / Mecc Alte / Leroy Somer<br><strong>CONTROL MODULE:</strong> Deep Sea</p>',
                'image' => '/images/banner/Industrial Transformer at Betelco Factory.png',
                'sort_order' => 1,
            ],
            [
                'name' => 'GAS GENERATORS',
                'short_description' => '<p>Natural Gas / Biogas / LPG Generating Sets<br>High fuel efficiency &amp; continuous prime power operation<br>Low emission &amp; reliable industrial performance</p>',
                'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png',
                'sort_order' => 2,
            ],
            [
                'name' => 'ACOUSTIC CANOPY',
                'short_description' => '<p>Weatherproof &amp; Sound-Attenuated Canopy<br>Heavy-duty powder-coated steel enclosure<br>Engineered for low noise level &amp; easy maintenance access</p>',
                'image' => '/images/banner/Sunset Power Transformer Substation.png',
                'sort_order' => 3,
            ],
            [
                'name' => 'AUTO TRANSFER SWITCH – ATS',
                'short_description' => '<p>Automatic Mains Failure (AMF) &amp; ATS Panel<br>Seamless power transfer between utility grid and generator<br>Microprocessor-based protection &amp; monitoring</p>',
                'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png',
                'sort_order' => 4,
            ],
        ];

        foreach ($items as $item) {
            Product::updateOrCreate(
                ['slug' => Str::slug($item['name'])],
                [
                    'product_category_id' => $category->id,
                    'name' => $item['name'],
                    'short_description' => $item['short_description'],
                    'image' => $item['image'],
                    'sort_order' => $item['sort_order'],
                    'is_active' => true,
                ]
            );
        }
    }
}
