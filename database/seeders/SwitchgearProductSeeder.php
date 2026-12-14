<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class SwitchgearProductSeeder extends Seeder
{
    public function run(): void
    {
        $category = ProductCategory::where('slug', 'switchgear')->first();
        if (! $category) {
            return;
        }

        $items = [
            [
                'name' => '12kV MEDIUM VOLTAGE SWITCHGEAR',
                'short_description' => '<p>VCB / LBS Metal-Clad Switchgear Panel<br>Rated Voltage: 12kV, Frequency: 50Hz<br>IEC 62271-200 Standards</p>',
                'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png',
                'sort_order' => 1,
            ],
            [
                'name' => 'LOW VOLTAGE SWITCHGEAR',
                'short_description' => '<p>LT Switchgear &amp; Main Distribution Panel<br>ACB / MCCB Incoming &amp; Outgoing Feeders<br>Up to 6300A, IEC 61439 Standards</p>',
                'image' => '/images/banner/Industrial Transformer at Betelco Factory.png',
                'sort_order' => 2,
            ],
            [
                'name' => 'POWER FACTOR IMPROVEMENT PLANT – PFI',
                'short_description' => '<p>Automatic Capacitor Bank Panel<br>Detuned &amp; Standard Harmonic Filter Options<br>Improves power factor &amp; reduces utility penalties</p>',
                'image' => '/images/banner/Sunset Power Transformer Substation.png',
                'sort_order' => 3,
            ],
            [
                'name' => 'DISTRIBUTION BOARDS',
                'short_description' => '<p>Sub-Distribution Boards (SDB) &amp; Final Distribution Boards (FDB)<br>Powder-coated IP-rated enclosures<br>Custom busbar &amp; breaker configurations</p>',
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
