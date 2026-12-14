<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TransformerProductSeeder extends Seeder
{
    public function run(): void
    {
        $category = ProductCategory::where('slug', 'transformers')->first();
        if (! $category) {
            return;
        }

        $items = [
            [
                'name' => 'HV/LV DISTRIBUTION TRANSFORMERS',
                'short_description' => '<p>Ground/Pole Mounted Oil Immersed Type<br>50kVA – 3150kVA<br>Frequency 50/60 Hz<br>IEC Standards</p>',
                'image' => '/images/banner/Industrial Transformer at Betelco Factory.png',
                'sort_order' => 1,
            ],
            [
                'name' => 'POWER TRANSFORMERS',
                'short_description' => '<p>ONAN / ONAF Cooling Type<br>3.15 MVA – 20 MVA (33/11 kV)<br>With OLTC / OCTC<br>IEC 60076 Standards</p>',
                'image' => '/images/banner/Sunset Power Transformer Substation.png',
                'sort_order' => 2,
            ],
            [
                'name' => 'CAST RESIN TRANSFORMERS (Imported)',
                'short_description' => '<p>Dry-Type Cast Resin Transformer<br>100 kVA – 3150 kVA<br>Fire-retardant &amp; maintenance-free<br>Ideal for indoor commercial &amp; hospital installations</p>',
                'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png',
                'sort_order' => 3,
            ],
            [
                'name' => 'STATION TRANSFORMERS',
                'short_description' => '<p>Auxiliary Station Service Transformers<br>Designed for power plants &amp; grid substations<br>High reliability &amp; low no-load loss</p>',
                'image' => '/images/banner/Sunset Power Transformer Substation.png',
                'sort_order' => 4,
            ],
            [
                'name' => 'ISOLATION TRANSFORMERS',
                'short_description' => '<p>Galvanic Isolation &amp; Noise Suppression<br>10 kVA – 1000 kVA<br>Protects sensitive industrial &amp; medical equipment</p>',
                'image' => '/images/banner/Industrial Transformer at Betelco Factory.png',
                'sort_order' => 5,
            ],
            [
                'name' => 'AUTO TRANSFORMERS',
                'short_description' => '<p>Step-Up / Step-Down Voltage Regulation<br>High efficiency &amp; compact footprint<br>Custom voltage ratios available</p>',
                'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png',
                'sort_order' => 6,
            ],
            [
                'name' => 'CUSTOM BUILT TRANSFORMERS',
                'short_description' => '<p>Engineered to client specifications<br>Special voltage ratios, vector groups, and enclosures<br>Full type &amp; routine testing</p>',
                'image' => '/images/banner/Industrial Transformer at Betelco Factory.png',
                'sort_order' => 7,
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
