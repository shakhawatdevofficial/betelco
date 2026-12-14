<?php

namespace Database\Seeders;

use App\Models\ProductCategory;
use Illuminate\Database\Seeder;

class ProductCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'TRANSFORMERS', 'slug' => 'transformers', 'image' => '/images/what-we-have/distribution-transformer.png', 'sort_order' => 1],
            ['name' => 'SWITCHGEAR', 'slug' => 'switchgear', 'image' => '/images/what-we-have/switchgear.png', 'sort_order' => 2],
            ['name' => 'DIESEL/GAS GENERATORS', 'slug' => 'diesel-gas-generators', 'image' => '/images/what-we-have/generator.png', 'sort_order' => 3],
            ['name' => 'BUSDUCT SYSTEM', 'slug' => 'busduct-system', 'image' => '/images/what-we-have/bbt-busduct.png', 'sort_order' => 4],
            ['name' => 'SOLAR ENERGY SOLUTIONS', 'slug' => 'solar-energy-solutions', 'image' => '/images/what-we-have/solar-panel.png', 'sort_order' => 5],
            ['name' => 'OTHER PRODUCTS', 'slug' => 'other-products', 'image' => '/images/what-we-have/power-transformer.png', 'sort_order' => 6],
        ];

        foreach ($categories as $category) {
            ProductCategory::updateOrCreate(['slug' => $category['slug']], $category);
        }
    }
}
