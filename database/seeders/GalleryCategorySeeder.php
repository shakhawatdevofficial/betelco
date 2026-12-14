<?php

namespace Database\Seeders;

use App\Models\GalleryCategory;
use Illuminate\Database\Seeder;

class GalleryCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            'Exports',
            'Transformers',
            'Exhibitions',
            'Switchgear',
            'Factory',
            'Generators',
            'BBT',
            'Solar',
            'Support',
            'Events',
            'Office',
        ];

        foreach ($categories as $idx => $name) {
            GalleryCategory::updateOrCreate(
                ['name' => $name],
                ['sort_order' => $idx + 1]
            );
        }
    }
}
