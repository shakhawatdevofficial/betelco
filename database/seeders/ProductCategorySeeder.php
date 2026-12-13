<?php

namespace Database\Seeders;

use App\Models\ProductCategory;
use Illuminate\Database\Seeder;

class ProductCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Distribution Transformer', 'slug' => 'distribution-transformer', 'sort_order' => 1],
            ['name' => 'Power Transformer', 'slug' => 'power-transformer', 'sort_order' => 2],
            ['name' => 'Dry Type Transformer', 'slug' => 'dry-type-transformer', 'sort_order' => 3],
            ['name' => 'Special Purpose Transformer', 'slug' => 'special-purpose-transformer', 'sort_order' => 4],
            ['name' => 'Package Substation', 'slug' => 'package-substation', 'sort_order' => 5],
        ];

        foreach ($categories as $category) {
            ProductCategory::updateOrCreate(['slug' => $category['slug']], $category);
        }
    }
}
